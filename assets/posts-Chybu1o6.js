const d=`---
title: I'd never touched an API gateway. So I installed one.
date: 2026-08-06
excerpt: I'd never touched API infrastructure before this week. Here's what happened when I installed Tyk's open source gateway, including the two things that broke.
tags: tyk, api gateway, docker, beginner
---

I'm a UX/UI designer and frontend developer. I read and write code, but I'd never worked with API infrastructure before this week. I'd heard the term "API gateway" thrown around and nodded along without really knowing what it meant.

So I installed one. This is what happened, including the parts that broke, because those were the most useful parts.

<div class="mt-10 mb-3 not-prose">
  <div class="w-8 h-1 rounded-full mb-2" style="background-color:#01D6FB"></div>
  <p class="font-black text-xl sm:text-2xl text-white uppercase tracking-tight leading-tight" style="font-family:'Milkyway', sans-serif">What you'll need</p>
</div>

<div class="grid grid-cols-2 sm:grid-cols-4 gap-4 my-6 not-prose">
  <div class="flex flex-col items-center text-center gap-2 rounded-2xl border border-white/10 bg-[#1C1C21] p-4">
    <span class="text-3xl">💻</span>
    <span class="text-xs text-gray-400 leading-snug">Windows, Mac, or Linux</span>
  </div>
  <div class="flex flex-col items-center text-center gap-2 rounded-2xl border border-white/10 bg-[#1C1C21] p-4">
    <span class="text-3xl">🐳</span>
    <span class="text-xs text-gray-400 leading-snug">Docker Desktop</span>
  </div>
  <div class="flex flex-col items-center text-center gap-2 rounded-2xl border border-white/10 bg-[#1C1C21] p-4">
    <span class="text-3xl">⏱️</span>
    <span class="text-xs text-gray-400 leading-snug">About an hour, more if Docker fights you first</span>
  </div>
  <div class="flex flex-col items-center text-center gap-2 rounded-2xl border border-white/10 bg-[#1C1C21] p-4">
    <span class="text-3xl">🌱</span>
    <span class="text-xs text-gray-400 leading-snug">No prior experience needed</span>
  </div>
</div>

## What is an API gateway?

Think of it like front of house in a restaurant. Customers don't walk into the kitchen. There's someone at the front who does four jobs:

<div class="grid grid-cols-1 gap-3 sm:gap-4 my-6 not-prose">
  <div class="rounded-2xl border border-white/10 bg-[#1C1C21] p-4 flex items-center gap-4">
    <div class="text-5xl shrink-0 relative -top-1">🎫</div>
    <p class="text-sm leading-snug"><span class="font-bold text-white uppercase tracking-wide">Authentication</span><span class="text-gray-400"> -> Checks whether you've got a booking.</span></p>
  </div>
  <div class="rounded-2xl border border-white/10 bg-[#1C1C21] p-4 flex items-center gap-4">
    <div class="text-5xl shrink-0 relative -top-1">🚦</div>
    <p class="text-sm leading-snug"><span class="font-bold text-white uppercase tracking-wide">Rate limiting</span><span class="text-gray-400"> -> Controls how fast orders go to the kitchen so it doesn't get buried.</span></p>
  </div>
  <div class="rounded-2xl border border-white/10 bg-[#1C1C21] p-4 flex items-center gap-4">
    <div class="text-5xl shrink-0 relative -top-1">🧭</div>
    <p class="text-sm leading-snug"><span class="font-bold text-white uppercase tracking-wide">Routing</span><span class="text-gray-400"> -> Knows which station makes which dish, so the order goes to the right place.</span></p>
  </div>
  <div class="rounded-2xl border border-white/10 bg-[#1C1C21] p-4 flex items-center gap-4">
    <div class="text-5xl shrink-0 relative -top-1">📋</div>
    <p class="text-sm leading-snug"><span class="font-bold text-white uppercase tracking-wide">Observability</span><span class="text-gray-400"> -> Keeps a record of everything that was ordered.</span></p>
  </div>
</div>

The chefs just cook. They don't need to know who's allowed in the building or how busy the dining room is. They just do their job.

<span class="font-bold text-[#F087FE]">An API gateway is that front of house, but for your backend services.</span> One entrance. Every request comes through it. It checks who you are, sends the request to the right service behind the scenes, and writes down what happened. Your actual services get to just do their job, the same way the chefs do.

That's it. The whole concept, really. Everything below is just me setting one up and finding out what that looks like in practice.

## What you get at the end

Before any of the setup, here's what you're working toward: a request goes into the gateway, and a real response comes back from a service sitting behind it. Nothing complicated, just proof that the front door works.

By the end of this, you'll have Tyk running on your own machine, with your own tiny API sitting behind it, and a response you got back through the gateway rather than straight from the service.

![A request to the gateway coming back with a real response from the service behind it](/blog/tyk/06-fix-success.png)

Ignore the mess above the last few lines, that's me fixing the problem you'll read about further down. The bit that matters is the very last command, \`Invoke-RestMethod http://localhost:8080/echo-test/get\`, and the response under it: \`host=postman-echo.com\`. That's the proof. My request hit the gateway on my machine, the gateway forwarded it to postman-echo.com, and the real reply came all the way back.

If you're a beginner like I was, that's the whole point. Everything else is just how you get there.

## Step 1: Starting from zero

I want to be upfront about something: the first real hurdle wasn't Tyk. It was just getting Docker working. If you've never used Docker before, don't skip this bit and assume it'll be fine, get the small win first.

Before I'd even cloned Tyk's repo, Docker Desktop stopped me with a dialog telling me Windows Subsystem for Linux wasn't installed.

![Docker Desktop telling me WSL isn't installed](/blog/tyk/00a-wsl-not-installed.png)

I tried to bring Tyk up anyway, thinking I'd sort WSL out later. Every image pull failed with errors like "failed to resolve reference" and EOF on the registry request. I didn't get it running that first time, so I closed everything and left it.

![docker compose up failing to pull the Tyk image, with a registry error](/blog/tyk/00b-pull-failing.png)

I came back to it later, and this time it just worked. \`docker run hello-world\` pulled cleanly, and when I brought the Tyk stack up with \`docker compose up -d\`, every image pulled and both containers started without a single error.

None of that had anything to do with Tyk specifically. It was Docker and WSL sorting themselves out, and it ate up more time than the actual gateway setup did. If you hit registry errors or a WSL prompt before you've even seen Tyk running, that's normal. Get Docker working first, confirm it with the hello-world check below, then come back to Tyk.

Run this to confirm Docker actually works on your machine:

\`\`\`
docker run hello-world
\`\`\`

If that pulls an image and prints a friendly message back at you, Docker is working. That's the whole check.

![docker run hello-world printing its friendly confirmation message](/blog/tyk/01-hello-world.png)

Only once that worked did I move on to Tyk itself:

\`\`\`
git clone https://github.com/TykTechnologies/tyk-gateway-docker
cd tyk-gateway-docker
docker compose up -d
\`\`\`

That pulls down and starts Tyk's gateway using Docker Compose.

![docker compose up -d pulling every image and starting both containers cleanly, no errors](/blog/tyk/00c-compose-success.png)

Once it's up, you can check the gateway is actually alive with a health check, from PowerShell:

\`\`\`
Invoke-RestMethod http://localhost:8080/hello
\`\`\`

It should come back with \`status: pass\`.

![The gateway health check at /hello returning status pass](/blog/tyk/02-health-check.png)

Small as it sounds, that was a genuine little celebration moment for me. Before you touch anything complicated, you want proof the thing is actually running. Now it was.

## Step 2: Writing your first API definition

Here's the bit that sounded scariest to me going in: the "API definition." It sounds like something you need training for. It isn't. It's just a small JSON file.

There's an example one in the apps folder, and only two lines in it actually matter:

- \`listen_path\`, the address the gateway listens on
- \`target_url\`, the real service it forwards requests to

That's genuinely the whole idea of a gateway, shrunk down into two lines of JSON. Something comes in on the listen path, it gets forwarded to the target URL. Front of house, taking your order to the right kitchen.

![One of Tyk's example API definitions, with listen_path and target_url visible in the proxy block](/blog/tyk/03-api-definition.png)

So I wrote my own definition, pointed at a simple public test service, so I'd see a result immediately rather than waiting on anything of my own.

## Step 3: When it breaks

It didn't work first time. Here's what actually happened.

### Break one: a 503

My first request came back with a 503. My instinct was that I'd broken the gateway config. Turned out the gateway was fine, it was the service behind it (httpbin.org) that was down.

![Calling the gateway's keyless-test endpoint and getting a 503 back](/blog/tyk/04a-503-gateway.png)

I confirmed this by calling httpbin.org directly, without going through the gateway at all, and got the exact same error back. So the gateway had done its job correctly, it just had nowhere useful to send the request.

![The same 503, this time calling httpbin.org directly without going through the gateway](/blog/tyk/04b-503-direct.png)

Lesson: a 503 from the gateway doesn't necessarily mean the gateway is broken. It can mean the gateway is working fine and its upstream isn't. I switched to a different public test service, postman-echo.com, which was reliable, and moved on.

### Break two: Not Found, caused by an invisible character

The second one was more frustrating because there was nothing visibly wrong. I'd written the config file, saved it, restarted the gateway, and got a plain "Not Found" back.

The config looked correct. It read correctly. But it turned out that when I saved the file, the editor had added an invisible character right at the start of it. The gateway didn't error loudly about this, it just silently treated the file as invalid and skipped it, like it wasn't there at all.

<div class="my-8 pl-5 border-l-4 border-[#F844C2] not-prose">
  <p class="text-2xl sm:text-3xl font-black text-white leading-tight tracking-tight" style="font-family:'Milkyway', sans-serif">One invisible character. That's all it took to make the gateway act like my file didn't exist.</p>
</div>

![Restarting the gateway and getting Not Found back for the new definition](/blog/tyk/05-not-found.png)

Rewriting the file cleanly, without that hidden character at the start, fixed it.

![The file rewritten cleanly, the gateway restarted and given a few seconds, then a real response coming back](/blog/tyk/06-fix-success.png)

Two smaller things I learned alongside this: <span class="font-bold text-[#F087FE]">the gateway only reads new config files when it restarts, and it needs a few seconds after that to fully reload before it'll actually route to your new definition.</span> I called it too early a couple of times and assumed I'd broken something again, when really I just hadn't waited.

If you're new to this like I was, these two errors are probably the most useful part of this whole post. They're exactly where I got stuck, and they're the kind of thing that feels like a personal failure in the moment but is actually just how this works.

<div class="mt-10 mb-3 not-prose">
  <div class="w-8 h-1 rounded-full mb-2" style="background-color:#8C52FD"></div>
  <p class="font-black text-xl sm:text-2xl text-white uppercase tracking-tight leading-tight" style="font-family:'Milkyway', sans-serif">Quick recap</p>
</div>

<div class="rounded-2xl border border-white/10 bg-[#1C1C21] p-5 my-6 not-prose">
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
    <div>
      <p class="text-sm font-bold text-[#F844C2] uppercase tracking-wide mb-2">❌ Broke</p>
      <p class="text-sm text-gray-400 leading-snug mb-2">503 Service Unavailable: the test service was down, not the gateway.</p>
      <p class="text-sm text-gray-400 leading-snug">Not Found: an invisible character at the start of the config file, silently skipped.</p>
    </div>
    <div>
      <p class="text-sm font-bold text-[#25E995] uppercase tracking-wide mb-2">✅ Fixed</p>
      <p class="text-sm text-gray-400 leading-snug mb-2">Switched to a more reliable test service, postman-echo.com.</p>
      <p class="text-sm text-gray-400 leading-snug">Rewrote the file cleanly, then gave the gateway a few seconds to restart and reload.</p>
    </div>
  </div>
</div>

## Where you end up

At the end of this, I had my own API definition, pointing at a real service, sitting behind my own gateway on my own machine. A request goes in through the gateway's listen path, gets forwarded to the target, and a real response comes back, the same one you saw at the top of this post.

From here, a couple of obvious next steps if you want to keep going: point the gateway at a real service of your own instead of a public test one, or turn on one of the gateway's actual jobs, like rate limiting, and see what it does to your requests.

<span class="font-bold text-[#F087FE]">I went in not knowing what an API gateway even was. By the end of the week I had one running, with my own thing behind it, and a much clearer sense of what "front of house for your backend" actually means in practice.</span>
`,c=Object.assign({"../blog/posts/first-time-with-tyk-api-gateway.md":d});function g(e){const t=e.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);if(!t)return{meta:{},body:e.trim()};const[,n,s]=t,a={};return n.split(/\r?\n/).forEach(o=>{const i=o.match(/^([^:]+):\s*(.*)$/);if(!i)return;const[,l,h]=i;a[l.trim()]=h.trim()}),a.tags?a.tags=a.tags.split(",").map(o=>o.trim()).filter(Boolean):a.tags=[],{meta:a,body:s.trim()}}function p(e){return e.split("/").pop().replace(/\.md$/,"")}const r=Object.entries(c).map(([e,t])=>{const{meta:n,body:s}=g(t);return{slug:p(e),title:n.title||"Untitled",date:n.date||"",excerpt:n.excerpt||"",tags:n.tags,body:s}}).sort((e,t)=>e.date<t.date?1:-1);function u(){return r}function w(e){return r.find(t=>t.slug===e)}export{w as a,u as g};
