// EDIT THESE THREE VALUES, then save.
const CONFIG = {
  // From Firebase > Realtime Database (looks like https://myproject-default-rtdb.firebaseio.com)
  databaseURL: "https://pillquest-31e6f-default-rtdb.asia-southeast1.firebasedatabase.app/",
  // Make this long and random: anyone who knows it can send you notifications
  ntfyTopic: "pillquest-sarkar-family-8392",
  timezone: "Asia/Kolkata",
  stopAfterMinutes: 240 // stop reminding 4 hours after the scheduled time
};
if (typeof module !== "undefined") module.exports = CONFIG;
