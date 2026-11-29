# Game Night Buzzer

A free buzzer for trivia and game nights, built to run in a phone browser.

- Everyone joins with the same room code and gets their own buzzer color.
- The first buzz locks everyone else out and shows who buzzed in.
- One person hosts. Only one device can host a given room code at a time.
- The host has a buzzer too, plus controls to mark answers correct (+1) or wrong, reset the buzzers, and edit scores.
- Scores show at the top of every screen.

## How to play

1. The host opens the site, picks **Host a game**, and taps **Open room**.
2. The host taps **Copy link** and sends it to the group (or reads out the room code).
3. Players open the link, enter a name, and tap **Join game**.

## How it works

It's a single static page (`index.html`) hosted on GitHub Pages. Devices connect directly to the host's browser over WebRTC using [PeerJS](https://peerjs.com/) and its free public connection server. The host's browser keeps the game state and saves scores in local storage, so a host reload keeps the scores.

Notes:
- The host needs to keep the page open for the game to run.
- Some strict networks (certain cellular carriers or work Wi-Fi) block direct browser connections. If a player can't connect, have them switch to the same Wi-Fi as the host.
