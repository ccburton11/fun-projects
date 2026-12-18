# Game Night Buzzer

A free buzzer and trivia board for game night, built to run in a phone browser.

## Two ways to play

**Buzzer only.** Everyone joins with a room code and gets their own buzzer color. The first buzz locks everyone else out. The host has a buzzer too, marks answers right (+1) or wrong, and resets the buzzers.

**Trivia board.** The host loads a full quiz board (a random game from [J-Archive](https://j-archive.com), a specific J-Archive game, or the built-in sample game). A TV or laptop shows the board, phones are the buzzers, and the host runs the game from their phone:

1. The host taps a clue. It shows on the TV and on everyone's phone.
2. The host reads it, then taps **Open buzzers**. First buzz wins.
3. The host marks it right or wrong. Right adds the clue's value and gives that player the next pick. Wrong takes the value away (you can turn that off) and reopens the buzzers for everyone else.
4. Bonus "Double Down" clues let the player who found them wager.
5. The final round takes wagers and written answers on each phone, then the host judges them.

## Getting set up

1. The host opens the site, picks **Host a game**, and taps **Open room**.
2. On the TV or laptop, open the same site, pick **Shared screen**, and enter the room code.
3. Players open the link from the host's **Copy link** button, enter a name, and tap **Join game**.
4. For a board game, the host opens **Play from J! Archive** on the host desk.

## When the host wants to play too

On a trivia board, the host usually runs the game and doesn't buzz. To play along, check **I'm playing too** on the host desk.

- The host gets a buzzer whenever buzzers are open, and shows up in the scores.
- The host never sees the answer ahead of time. When someone buzzes in and says their answer out loud, the host taps **Send answer to (name)**. That player sees the answer on their phone and taps **I got it** or **I missed it**, and the score updates on its own.
- If they missed it, buzzers open right back up so the others can steal.
- If the host buzzes in, they say their answer out loud, tap **Check my answer**, and then tap Correct or Wrong.
- The host can still tap Correct or Wrong at any time to make the call themselves.

## Open buzzers automatically

To keep the host from timing the buzzers, check **Open buzzers automatically after 7.56 seconds**, which is about how long the average clue takes to read. A yellow bar counts down on every screen, buzzes before it runs out don't count, and after a wrong answer the buzzers reopen right away for the others.

## How it works

It's a single static page (`index.html`) on GitHub Pages. Devices connect straight to the host's browser over WebRTC using [PeerJS](https://peerjs.com/) and its free public connection server. The host's browser holds the game (including the answers, which never get sent to phones or the TV) and saves it in local storage, so a host reload keeps the scores.

J-Archive pages are loaded in the host's browser when the game starts. J-Archive doesn't let other websites read its pages directly, so the page needs a go-between. The app tries your own helper first (below), then two free public services (codetabs and allorigins). The free ones are often busy or down. If nothing works, the sample game always does.

## Set up the J-Archive helper (about 5 minutes, free)

The helper is a tiny Cloudflare Worker ([`helper/worker.js`](helper/worker.js)) that fetches one J-Archive game page at a time for the buzzer site. It only fetches J-Archive game pages, nothing else. GitHub deploys it for you.

1. Make a free account at [dash.cloudflare.com](https://dash.cloudflare.com/sign-up). Open **Workers & Pages** once so Cloudflare sets up your `workers.dev` address.
2. Go to **My Profile → API Tokens → Create Token**, use the **Edit Cloudflare Workers** template, and create the token.
3. In this GitHub repo, go to **Settings → Secrets and variables → Actions → New repository secret**. Name it `CLOUDFLARE_API_TOKEN` and paste the token.
4. Go to **Actions → Deploy J-Archive helper → Run workflow**. When it finishes, the log shows the helper's address, like `https://jarchive-helper.your-name.workers.dev`.
5. In the buzzer, open **Play from J! Archive** on the host desk, paste that address in **Helper address**, and tap **Save**.

If the deploy says it can't tell which account to use, also add a secret named `CLOUDFLARE_ACCOUNT_ID` with the Account ID from the Cloudflare dashboard's Workers & Pages page.

Notes:
- The host needs to keep the page open for the game to run.
- Some strict networks (certain cellular carriers or work Wi-Fi) block direct browser connections. If a player can't connect, have them switch to the same Wi-Fi as the host.
- J-Archive is a fan-run archive. This project isn't affiliated with it or with any TV show.
