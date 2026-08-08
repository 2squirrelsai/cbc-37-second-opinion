const $ = (s) => document.querySelector(s);
$('#sourced').addEventListener('change', async (e) => {
  if (!e.target.checked) return;
  e.target.checked = await chrome.permissions.request({ origins: ['https://*/*'] });
});
