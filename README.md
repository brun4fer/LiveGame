# Live Game

Live Game is a collaborative football-analysis platform for recording a match, reviewing the live feed without interrupting the recording, tagging tactical moments and sharing the resulting analysis with the staff.

This is the complete client user guide. The interface is in English, so button and menu names are written exactly as they appear in the application.

## Contents

1. [Recommended equipment](#recommended-equipment)
2. [Accounts and team access](#accounts-and-team-access)
3. [Sign-in access](#sign-in-access)
4. [Prepare the application](#prepare-the-application)
5. [Create and manage a match](#create-and-manage-a-match)
6. [Record a match live](#record-a-match-live)
7. [Use live replay](#use-live-replay)
8. [Tag and edit moments](#tag-and-edit-moments)
9. [Mark the match periods](#mark-the-match-periods)
10. [Save and upload the complete recording](#save-and-upload-the-complete-recording)
11. [Identify submoments](#identify-submoments)
12. [Use Playlists](#use-playlists)
13. [Use Reports](#use-reports)
14. [Use Maps](#use-maps)
15. [Settings and shared media](#settings-and-shared-media)
16. [Backups and data safety](#backups-and-data-safety)
17. [Match-day checklist](#match-day-checklist)
18. [Troubleshooting](#troubleshooting)

## Recommended equipment

For the camera computer:

- A Windows or macOS computer with the latest Google Chrome or Microsoft Edge.
- A camera or capture card recognised as a webcam.
- A stable internet connection, preferably wired Ethernet.
- Enough free disk space for the complete local recording.
- The production Live Game HTTPS address. Camera access may not work over insecure HTTP.

For staff devices:

- A recent version of Chrome, Edge or Safari.
- A stable Wi-Fi or wired connection.
- A separate Live Game account for each staff member.

Keep the camera computer connected to power. Its Live Game tab must remain open while a part is recording and until **End part** or **End match** has finished finalising the current MP4.

## Accounts and team access

### Create the first account and team

1. Open Live Game and select **Create account**.
2. Enter your name, username and password.
3. Use a username with 3–40 letters, numbers, dots, hyphens or underscores.
4. Use a password with at least 10 characters, including uppercase, lowercase and a number.
5. After registration, choose **Create team**.
6. Enter the team name and select **Create workspace**.

The person who creates the workspace prepares the team configuration and invites the remaining staff.

### Invite another staff member

1. Open **Settings**.
2. In **Team access**, choose **Analyst** or **Administrator**.
3. Select **Create invitation**.
4. Copy the invitation code and send it privately to the intended staff member.

An invitation expires after 24 hours and can only be used once.

### Join an existing team

1. Create your own Live Game account.
2. On the first setup screen, select **Join team**.
3. Paste the invitation code supplied by the team administrator.
4. Select **Join workspace**.

Do not create a second team when you intend to access an existing workspace. Matches, recordings and moments are only shared between accounts in the same workspace.

### Concurrent access

Live Game detects when other staff members are using the workspace. The warning is informational: select **Continue anyway** when everyone is intentionally working on the same match.

Each person controls their own replay position. One person rewinding, pausing or selecting a moment does not move another person's video.

## Sign-in access

Only the initial account sign-in is currently required. After signing in and joining a workspace, staff can open all Live Game areas without entering another password.

Each staff member should use their own account. Always select **Sign out** when leaving a shared device.

## Prepare the application

Complete this configuration before creating the first match.

### Create seasons

1. Open **Maintenance**.
2. Select **Seasons**.
3. Enter the season name and optional start and end dates.
4. Select **Add**.

### Create clubs or teams

1. In **Maintenance**, select **Clubs / teams**.
2. Enter the full name and an optional short name.
3. Select **Add**.

Create every possible opponent needed for the competition.

### Create competitions

1. In **Maintenance**, select **Competitions**.
2. Enter the competition name.
3. Choose its season.
4. Select all participating clubs.
5. Select **Add**.

Create the season and clubs before creating the competition.

### Configure moments and submoments

Open **Settings** to define the analysis model.

A **main moment** is an event tagged during the match, such as Offensive Organisation, Defensive Transition or Set Pieces. Configure:

- **Name**: the label shown to the analyst.
- **Code**: a short internal identifier.
- **Color**: used on buttons, lists and timelines.
- **Key**: the keyboard shortcut used during tagging.
- **Available submoments**: detailed actions that may later be recorded inside this moment.

A **submoment action** is identified during review. Configure its name, code, colour and shortcut, then choose whether it requires a pitch location, goal location, both or neither.

Avoid assigning the same shortcut to two actions. The **Shortcuts** panel provides a quick overview of all configured keys.

## Create and manage a match

1. Open **New match**.
2. Select the **Season**, **Competition** and **Opponent**.
3. Optionally enter the round, date, venue and notes.
4. Select **Create match**.

Only clubs assigned to the selected competition are available as opponents.

From **Matches**, you can search by title, opponent or competition; select **Open Live Game**; use the pencil to edit a match; or use the bin to delete it and all associated moments.

Deleting a match is permanent. Download a backup first when its data may be required later.

## Record a match live

Only the camera computer starts and ends the recording.

### Connect the camera

1. Open the match and select the camera button, labelled **Connect camera**.
2. Allow browser access to the camera and microphone.
3. If more than one camera is available, select the correct device.
4. Confirm that the live image is visible. If a phone or capture source arrives vertically, use the rotation button to move through 0°, 90°, 180° and 270° until it is horizontal.
5. Check the orientation before selecting **Start live**. Rotation is locked while a recording part is active and is applied to the preview, complete MP4, replay and exported clips.

If using a capture card, select it as the camera source. Test audio and video before kick-off. Live Game remembers the chosen rotation for each camera on that computer.

### Start recording

1. Select **Start live**.
2. Choose the local folder where the complete recording will be saved.
3. Approve write access to that folder.
4. Wait for confirmation that recording has started.

Live Game creates an `.mp4` file named after the match and timestamp. At the same time, it creates short internal cloud replay segments so staff can rewind during the live event.

### Use a YouTube link instead of a local camera

When another person is already broadcasting the match on YouTube, the analysis computer does not need a camera or capture cable:

1. Open the match in **Live Game**.
2. Select the link button beside the camera and phone buttons.
3. Paste a normal YouTube video or live-stream URL and select **Show video**.
4. The video appears inside the match workspace. Every signed-in staff member who opens the same match sees that source.
5. Tag moments with the usual buttons. Select **End link** when the analysis session finishes.

The YouTube player remains responsible for play, pause, live delay and sound. A YouTube link can be used for viewing and tagging, but the browser cannot directly cut and export that third-party stream. Clip export remains available for locally recorded or uploaded match video.

When Cloudflare Stream is explicitly enabled and configured, **Start live** also publishes the same camera and audio through WebRTC. Staff accounts that open the same match automatically receive the live image. They do not need a camera connected to their own devices.

The first replay segment normally becomes available after approximately five seconds. Recording continues when a user rewinds, pauses, reviews a clip or returns to live.

### Use an Android or iPhone as a wireless camera

This method uses Wi-Fi or mobile data, not Bluetooth. Both devices must have a stable internet connection, and the production application must be opened through HTTPS.

1. Open the match on a computer and select the **phone** button beside **Connect camera**.
2. Scan the displayed QR code with the phone. A pairing link remains valid for eight hours and does not sign the phone into the staff account.
3. Turn the phone horizontally and open the link in Chrome on Android or Safari on iPhone.
4. Select **Connect camera** and allow camera and microphone access.
5. Select the rear camera from the list. Use **Rotate** if the preview is not horizontal.
6. Keep the phone page open with the screen unlocked. It now displays **Waiting for computer**; there are no recording controls on the phone.
7. Return to the match computer. When **Phone ready** appears, select **Start live**. The phone begins transmitting automatically.
8. Open the same match on any other staff computer. No second QR code is required: the live image appears automatically and each staff member can independently rewind or return to live.

At half-time, select **End part** on the match computer. Live Game asks the phone to stop and waits for its final replay segment before confirming the interval. Select **Start next part** on the computer for the second half. Use **End match** on the computer after the final whistle. The phone remains a camera throughout and follows these commands automatically.

If Wi-Fi drops briefly, the phone attempts to reconnect automatically. A warning about replay upload does not stop the live WebRTC image. A warning about the camera signal requires checking the phone camera permission or reopening the capture device.

### Pause at half-time

1. Select **End part** when the referee ends the first half.
2. Wait until Live Game confirms that the first-half MP4 was saved.
3. Take the same computer to the dressing room. The tagged moments, notes, timeline and individual MP4 export buttons remain available.
4. Review any tagged moment by selecting it. The original recording file is already closed, so it is safe to replay repeatedly during the interval.
5. Return to the camera position and select **Start next part**.
6. Live Game reconnects the camera and creates a separate second-half MP4 in the same folder.
7. Continue tagging normally. The match timeline resumes where the first half ended; time spent in the dressing room is not included.

Live Game automatically fills the 1H and 2H start/end markers when they are empty. They can still be adjusted manually. Do not rename, move or delete the recording files until the match work is complete.

### Resume an existing live session

If the page is interrupted, reopen the same match on the same computer. Live Game attempts to restore the local recording parts. The browser may ask for access to the recording folder again. Select **Start next part** to continue in a new MP4.

### End recording

1. Return to the camera computer.
2. Select **End match**.
3. Wait while **Finalizing…** is displayed.
4. Confirm that Live Game reports all local recording parts as saved.

Do not close the browser, disconnect the camera or remove the storage drive during finalisation.

## Use live replay

Drag the live timeline to any recorded position while recording continues.

| Control | Action |
| --- | --- |
| Back 15 seconds | Moves 15 seconds backwards |
| Back 5 seconds | Moves 5 seconds backwards |
| Play / Pause | Starts or pauses replay |
| Forward 5 seconds | Moves 5 seconds forwards |
| Forward 15 seconds | Moves 15 seconds forwards |
| `1×`, `2×`, `4×` | Changes replay speed |
| **Go Live** | Returns to the newest live image |
| Bin button | Deletes the most recently created moment |
| **Second** + **Go** | Jumps to an exact recording time |

Keyboard controls work when the cursor is not inside an input field:

- `Left Arrow`: back five seconds.
- `Right Arrow`: forward five seconds.
- `Space`: play or pause.
- Configured moment shortcut: tag that moment type.

The **LIVE** badge means you are watching the live edge. **REPLAY** shows how far behind live you are. The viewer counter shows staff currently connected to that session.

At the live edge, remote staff watch the low-latency WebRTC transmission. Moving backwards switches that user to the R2 replay segments; **Go Live** reconnects that user to WebRTC. This switch does not affect the camera operator or other viewers.

## Tag and edit moments

### Tag a moment

Select a main-moment button at the top of the Live Game workspace, or press its configured shortcut.

Live Game stores the previous 20 seconds ending at the current playhead:

- At the live edge, it ends at the current live time.
- During replay, it ends at the selected replay position.
- Near the beginning, its start is automatically limited to `00:00`.
- Near the start of the second half, its start is limited to the beginning of the second-half file and never crosses into the first-half recording.

The recording is never cut or interrupted. A moment is a saved time range pointing to the original video.

### Review and classify a moment

Select a row under **Tagged moments** or select its bar in the bottom timeline. Playback jumps to its start and stops at its end.

Use the green check for a positive outcome or the red cross for a negative outcome. Select the active result again to clear it.

Use the download icon beside a completed moment to export only that moment as an MP4. A moment from the current part becomes exportable after **End part** finalises that part.

### Adjust a moment

1. Select **Edit** beside the moment.
2. Change its type if necessary.
3. Enter the start and end times in seconds, or use the current video time.
4. Add optional notes.
5. Select **Save changes**.

The end must be after the start and within the recording duration.

### Delete a moment

Use **Delete** beside a moment, or use the bin below the player to remove the latest moment. Deleting a moment also deletes its submoments and removes it from playlists.

## Mark the match periods

Period markers are required for correct first-half and second-half filtering in Maps.

1. Move to the exact start of the first half and select **1H Start**.
2. Mark **1H End** at half-time.
3. Mark **2H Start** when the second half begins.
4. Mark **2H End** when it finishes.

After a marker is saved, selecting its main area jumps to that time. Use the small clock button beside it to replace the marker with the current time.

Occurrences outside a complete marked period appear as awaiting period markers and are excluded from normal half-based map results.

## Save the match recording locally

Live Game stores two related local forms of video:

- **Live replay segments**: short temporary pieces used for rewind while the page is open.
- **Recording parts**: final `.mp4` files saved to the folder chosen by the camera operator, normally one for each half.

Selecting **End part** finalises the current MP4 without ending the match. Selecting **Start next part** creates another MP4 and continues the same annotation timeline. The interval is not recorded and all moments remain attached to the same match.

The local files are the primary recording and no cloud upload is required for the same-computer workflow. Keep every part in the selected folder. Live Game remembers which global match-time range belongs to each file.

### Optional manual cloud upload

Cloud upload is not part of the normal two-part live workflow. Use **Upload new** in the analysis screens only for a separate, already combined match video that should be available on other devices. Do not upload only the second-half file as if it were the complete match.

Large optional uploads are split into small batches, retried automatically and can resume when the same file is selected again after an interruption.

### Use an existing cloud video

Select **Cloud library**, locate the recording and select **Use video**. This links the existing asset without uploading a duplicate.

Verify that the video belongs to the correct match and starts at the same reference time used during live tagging.

## Identify submoments

Select **Identify submoments** after at least one main moment exists.

1. Filter by main-moment type if required.
2. Select a moment or use the previous and next controls.
3. Use **Play all** to review every filtered moment in order.
4. Use `0.5×`, `1×`, `2×` or `4×` to change playback speed.
5. Select the required submoment action.
6. Pause at the exact action time.
7. If requested, select the occurrence position on the pitch and/or destination in the goal.
8. Optionally select the body part: right foot, left foot, head or other.
9. Add notes if needed.
10. Select **Save** followed by the action name.

Saved submoments appear below the form. Select one to return to its timestamp, use the pencil to edit it or the bin to delete it.

Use the green and red circular buttons to classify both the selected main moment and each saved submoment. Selecting the active colour again clears the result.

## Use Playlists

Every staff member has a default personal playlist. A live moment is automatically added to the default playlist of the person who tagged it.

1. Open **Playlists**.
2. Choose a playlist.
3. Select a clip to review it.
4. Select **Play all** to reproduce every clip in order.
5. Use the bin beside an item to remove it from the playlist without deleting the original moment.

You may create another personal playlist under **New personal playlist**. Shared workspace playlists also appear in the selector.

For playback, Live Game uses the complete cloud video first, a remembered local file second and available live segments as a fallback. If an old session has failed segments, upload its complete local recording to restore playback.

## Use Reports

Reports combine moments from one or more matches.

1. Open **Reports**.
2. Select the required matches, or use **Select all**.
3. Filter by **Moment** and **Submoment** if needed.
4. Choose the **Export quality**.
5. Select one clip, or use **Play all**.
6. Use the pencil to adjust a clip or the bin to delete its original moment.

### Export clips

1. Confirm that every selected match has a complete cloud video or local fallback.
2. Select **Export clips**.
3. Choose the destination folder.
4. Keep the page open until all clips have been processed.

Use **Load local fallback** when cloud video is unavailable. Select the corresponding original files; Live Game matches them by filename. Exporting creates new clips and does not modify the original recording.

### Sound in playback and exports

Video sound is disabled by default. Use the speaker button to enable it. The preference is shared by the Live Game video workspaces and also controls exports: **Without audio** creates silent MP4 clips; **With audio** preserves the source audio when the browser can read it. Reports show the same choice beside the export-quality filter.

Moment results in Reports use the same green and red circular buttons as the tagging workspace. Select a colour to set the result, or select the active colour again to clear it.

## Use Maps

1. Open **Maps**.
2. Select one match or **All matches**.
3. Filter by main moment, submoment and match period.
4. Select a point on the pitch or goal to open its moment video.
5. Select an action button to play all occurrences of that action.
6. Use **Play all** to review all currently filtered occurrences.

The pitch displays original match coordinates. Half filters depend on period markers. If cloud video is unavailable, select **Use local file** and choose the matching recording.

## Settings and shared media

### Edit the analysis model

In **Settings**, use **Edit** to change moment and submoment names, colours, codes, shortcuts and location requirements. Use **Delete** only when the type is no longer needed.

Coordinate shortcut changes before a match so everyone uses the same tagging scheme.

### Link the shared cloud library

The media library can be linked across Live Game and the Player, Team or Opponent analysis applications.

To link Live Game to another application:

1. Create a temporary linking code in the other application.
2. In Live Game, open **Settings** → **Shared cloud library**.
3. Paste the code under **Link this application**.
4. Select **Link**.

To connect another application from Live Game, select **Create linking code**, copy it and paste it into the other application.

Linking codes expire after 30 minutes and work once. Linking makes media available; it does not merge unrelated team databases or match data.

## Backups and data safety

Open **Maintenance** and select **Download data backup** regularly, especially before deleting matches or changing configuration.

The backup contains application data such as matches, moments and settings. Keep complete local recordings separately because a database backup does not replace video files.

Recommended practice:

- Keep two copies of every complete recording.
- Organise folders by season and competition.
- Upload the complete recording after each match.
- Verify playback in Reports or Playlists before deleting a local copy.
- Store invitation and linking codes privately.

## Match-day checklist

### Before leaving

- Confirm match, opponent and competition configuration.
- Confirm moment buttons and shortcuts.
- Charge the camera, capture card and computer.
- Check free disk space.
- Test the production URL and login.

### Before kick-off

- Connect the computer to power and stable internet.
- Open the correct match.
- Connect the correct camera and confirm audio/video.
- Select **Start live** and choose the recording folder.
- Wait for confirmation and the first replay segment.
- Mark **1H Start** at kick-off.

### During the match

- Keep the camera tab open.
- Tag moments with buttons or shortcuts.
- Rewind freely; recording continues.
- Use **Go Live** to return to the current action.
- At half-time, select **End part** and wait for the first-half MP4 to be saved.
- Review or export the tagged moments on the same computer.
- Select **Start next part** when the second half begins.
- The period markers are filled automatically when empty and can be corrected manually.

### After the match

- Select **End match** and wait for finalisation.
- Confirm that the `1H` and `2H` `.mp4` files exist and play locally.
- Verify several tagged moments and export one with its download button.
- Identify submoments and locations.
- Download a data backup.

## Troubleshooting

### The camera does not appear

- Use current Chrome or Edge.
- Confirm camera permission in the address bar.
- Close other applications using the camera.
- Reconnect the capture card and select **Connect camera** again.
- Confirm that the production page uses HTTPS.

An iPhone may appear directly on a Mac through Apple Continuity Camera. An Android phone only appears through a direct USB cable when that phone implements USB webcam mode. On a supported phone, open the USB connection notification and select **Webcam**. If this option does not exist, use a compatible HDMI output adapter and the USB capture card, or a supported virtual-camera application. When using the capture card, Live Game lists the capture device rather than the Android phone name.

### The camera signal is lost during recording

Live Game detects when the browser camera track ends or remains muted. It immediately stops adding data to the damaged part and attempts to preserve that MP4. After securing the HDMI, capture-card and USB connections, select **Reconnect & continue**. Recording resumes in a new part on the same match timeline and existing tagged moments remain available.

If the capture card continues sending black frames instead of reporting a disconnection, select the camera button manually. Live Game will preserve the current part before allowing the camera to be reconnected.

Test an unstable camera in QuickTime Player on macOS or the Camera application on Windows. If the signal also fails there, check the physical cable, capture card, USB port, camera power-saving settings and HDMI output before the match.

Use **Standard** capture for normal Full HD operation. Standard keeps the complete MP4 at high quality while using a lighter VP8 replay stream with ten-second segments. Select **Compatibility 720p** before connecting an unstable phone, HDMI adapter or capture card. This reduces resolution and encoder load for greater stability. The selected mode is remembered on that computer.

The diagnostic label over the live image shows the active mode, actual resolution, frame rate and reconnection count. Hover over the label or the camera status badge to see the recording and replay codecs and the latest capture event.

### Start live does not begin

- Connect the camera first.
- Choose a writable local folder.
- Use desktop Chrome or Edge, because direct folder recording may not be available elsewhere.
- Confirm another operator did not already start the session.

### The timeline cannot rewind yet

Wait for the first replay segment, normally about five seconds. If it remains unavailable, check the network and ask the administrator to verify cloud storage.

### Rewinding affects another person

It should not. Each device has an independent playhead. Ensure each staff member uses their own device and account.

### A video works in Reports but not in Playlists

Refresh and verify that the complete match video is ready. Playlists use the same complete cloud video and only fall back to live segments when necessary.

### A historical live clip is unavailable

Failed cloud segments cannot be recreated automatically. Upload the complete local recording, ensuring it uses the same timeline start as the live session.

### Maps show no points

- Select a match first.
- Check the moment, submoment and half filters.
- Confirm that the submoment has a pitch or goal location.
- Save all four match-period markers.

### A cloud video cannot be opened

- Refresh to obtain a new temporary playback address.
- Confirm the correct video is attached to the match.
- Use **Load local fallback** or **Use local file** when offered.
- If every device fails, ask the administrator to verify R2 and CORS.

### The complete local video is missing or incomplete

The camera tab may have closed before finalisation. Check the selected folder. Cloud replay segments may still exist, but they do not replace the complete local file.

## Administrator deployment appendix

This section is for the person deploying Live Game, not normal match-day users.

### Local development

1. Copy `.env.example` to `.env.local` or `.env`.
2. Configure PostgreSQL, the authentication secret and Cloudflare R2 credentials.
3. Run `npm install`.
4. Run `npm run prisma:migrate` and `npm run prisma:seed` for a new database.

For an existing deployed database, run `npx prisma migrate deploy` after pulling a version that contains new migrations. The wireless computer-control flow requires the `WirelessCameraConnection` migration before the new deployment receives traffic.
5. Run `npm run media:push` when initialising the shared media database.
6. Run `npm run dev` and open `http://localhost:3000`.

### Production requirements

- Deploy through HTTPS so camera capture works.
- Add the exact production and local domains to the R2 CORS policy.
- Allow `GET`, `PUT` and `HEAD`.
- Allow `Content-Type` and `Range` request headers.
- Expose `ETag`, `Content-Length`, `Content-Range` and `Accept-Ranges`.
- Never expose R2 secret keys in browser-side variables.
- Keep Live Game database credentials separate from unrelated applications unless sharing is explicitly intended.

### Realtime camera sharing

Live Game keeps the full local recording when using a camera on the computer. On HTTPS or localhost it also attempts to upload independent replay segments to R2. Cloudflare Stream is used for the real-time picture, and both services must be configured for live viewing and replay on other devices.

Cloudflare Stream is disabled by default while multi-device transmission is not being used.

1. Enable Cloudflare Stream on the same Cloudflare account.
2. Create an Account API Token with **Stream Write** permission.
3. Set `CLOUDFLARE_STREAM_ENABLED=true` only when realtime sharing is required.
4. Configure the `R2_*` variables for the Live Game replay bucket and allow the deployed HTTPS origin in its CORS policy. Both computer and phone attempt to upload replay segments while filming.
5. Add `CLOUDFLARE_STREAM_ACCOUNT_ID` to the local environment and Vercel.
6. Add `CLOUDFLARE_STREAM_API_TOKEN` to the local environment and Vercel. This secret must never use a `NEXT_PUBLIC_` prefix.
7. Leave `CLOUDFLARE_STREAM_RECORDING_MODE` set to `off`. Stream WebRTC does not currently record WHIP broadcasts; replay uses the separate R2 segments.
8. Optionally set `CLOUDFLARE_STREAM_ALLOWED_ORIGINS` to a comma-separated list of authorised hostnames.
9. Redeploy Live Game after changing the variables.

The wireless phone button is available only when Stream is configured. R2 credentials and the production-domain CORS entry are also required for shared rewind and clip export. Cloudflare Stream carries the current live image; R2 stores the independent ten-second replay segments. The database stores the short-lived remote-control state so the match computer can start and stop the paired phone reliably across Vercel instances. The Stream API token and R2 credentials remain server-side and are never included in the QR code.

Stream and R2 require internet access; a saved private analysis references the source recording, so its replay is only available when the relevant R2 segments were successfully uploaded. Live delivery and R2 usage may incur provider charges.

When developing through an insecure LAN address such as `http://192.168.x.x:3000`, replay segments stay in that browser instead of being uploaded to R2. Use `http://localhost:3000` on the camera computer, or HTTPS in production, for persistent cloud replay and full-video uploads.

Run `npm run r2:check` to verify R2 credentials without changing existing media. Run `npm run typecheck`, `npm run lint`, `npm test` and `npm run build` before deployment.
