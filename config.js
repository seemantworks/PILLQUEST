// EDIT THESE THREE VALUES, then save.
const CONFIG = {
  // From Firebase > Realtime Database (looks like https://myproject-default-rtdb.firebaseio.com)
  databaseURL: "https://YOUR-PROJECT-default-rtdb.firebaseio.com",
  // Make this long and random: anyone who knows it can send you notifications
  ntfyTopic: "pillquest-CHANGE-ME-7f3k9x2m",
  timezone: "Asia/Kolkata",
  stopAfterMinutes: 240 // stop reminding 4 hours after the scheduled time
};
if (typeof module !== "undefined") module.exports = CONFIG;
