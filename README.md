# TabPause(This is a Vibe Coded Project)

TabPause is a Manifest V3 Google Chrome extension designed to automatically pause YouTube videos the moment you switch away to another tab or application, and instantly resume playback when you return.

## Why it's useful

TabPause is exceptionally useful for **following along with coding tutorials**. When you are watching a tutorial and need to switch to your IDE or code editor to practice, the video will automatically pause. Once you are done typing and switch back to the browser to watch the next step, the video resumes seamlessly. This completely eliminates the tedious process of constantly having to manually click pause and play.

## How to Install

1. Open `chrome://extensions` in your Google Chrome browser.
2. Turn on **Developer mode** using the toggle switch in the top right corner.
3. Click the **Load unpacked** button.
4. Select the `TabPause` folder containing the extension files.
5. Open a YouTube video and test it out by switching tabs or windows!

## Note on Trackpad Gestures

Please note that OS-level trackpad gestures (like a three-finger swipe to switch desktops or applications) cannot be detected directly by Chrome extensions. However, TabPause handles this scenario flawlessly by utilizing tab visibility state and window focus changes. When you swipe away, the browser loses focus safely triggering TabPause to halt your video.
