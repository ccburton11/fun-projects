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
2. On the TV or laptop, open the same site, pick **TV screen**, and enter the room code.
3. Players open the link from the host's **Copy link** button, enter a name, and tap **Join game**.
4. For a board game, the host opens **Play a trivia board** on the host desk.

## How it works

It's a single static page (`index.html`) on GitHub Pages. Devices connect straight to the host's browser over WebRTC using [PeerJS](https://peerjs.com/) and its free public connection server. The host's browser holds the game (including the answers, which never get sent to phones or the TV) and saves it in local storage, so a host reload keeps the scores.

J-Archive pages are loaded in the host's browser when the game starts. J-Archive doesn't let other websites read its pages directly, so the page needs a go-between. The app tries your own helper first (below), then two free public services (codetabs and allorigins). The free ones are often busy or down. If nothing works, the sample game always does.

## Set up the J-Archive helper (about 5 minutes, free)

The helper is a tiny Cloudflare Worker that fetches one J-Archive game page at a time for the buzzer site. It only fetches J-Archive game pages, nothing else.

1. Make a free account at [dash.cloudflare.com](https://dash.cloudflare.com/sign-up).
2. Go to **Workers & Pages**, tap **Create**, then **Create Worker**. Give it a name like `jarchive-helper` and tap **Deploy**.
3. Tap **Edit code**, delete what's there, and paste in everything from [`helper/worker.js`](helper/worker.js). Tap **Deploy**.
4. Copy the Worker's address. It looks like `https://jarchive-helper.your-name.workers.dev`.
5. In the buzzer, open **Play a trivia board** on the host desk, paste that address in the **Helper address** box, and tap **Save**. It's saved on that device.

To check it, open the Worker's address with `?game_id=4500` on the end. You should see a J-Archive game page.

Notes:
- The host needs to keep the page open for the game to run.
- Some strict networks (certain cellular carriers or work Wi-Fi) block direct browser connections. If a player can't connect, have them switch to the same Wi-Fi as the host.
- J-Archive is a fan-run archive. This project isn't affiliated with it or with any TV show.
