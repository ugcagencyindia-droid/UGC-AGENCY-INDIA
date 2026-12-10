const SPREADSHEET_ID = '1TG09Ln4YSeucTUc1Fe0iT4Az472A15vE0K9WdqQ5jSg';

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheets()[0];
    const lastCol = sheet.getLastColumn();
    if (!lastCol) throw new Error('The first sheet needs column headers in row 1.');
    const headers = sheet.getRange(1, 1, 1, lastCol).getDisplayValues()[0];
    const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const aliases = {
      submissionid: () => data.submission_id || Utilities.getUuid(),
      respondentid: () => data.respondent_id || '',
      submittedat: () => data.submitted_at || new Date(),
      fullname: () => data.full_name || '',
      city: () => data.city || '',
      instagramhandle: () => data.instagram_url || '',
      instagram: () => data.instagram_url || '',
      instagramurl: () => data.instagram_url || '',
      whatsappnumber: () => data.whatsapp || '',
      whatsapp: () => data.whatsapp || '',
      primaryniche: () => Array.isArray(data.niches) ? data.niches.join(', ') : (data.niches || ''),
      niche: () => Array.isArray(data.niches) ? data.niches.join(', ') : (data.niches || ''),
      averageviews: () => data.average_views || '',
      dedicatedorganicrawunedited: () => data.raw_footage || '',
      creatorcategories: () => data.creator_type || '',
      bestperformingreelorportfoliolink: () => data.portfolio_url || '',
      portfoliolink: () => data.portfolio_url || '',
      email: () => data.email || '',
      country: () => data.country || '',
      state: () => data.state || '',
      creatortype: () => data.creator_type || '',
      languages: () => Array.isArray(data.languages) ? data.languages.join(', ') : (data.languages || ''),
      platforms: () => Array.isArray(data.platforms) ? data.platforms.join(', ') : (data.platforms || ''),
      formats: () => Array.isArray(data.formats) ? data.formats.join(', ') : (data.formats || ''),
      bio: () => data.bio || ''
    };
    const row = headers.map(h => {
      const key = norm(h);
      return aliases[key] ? aliases[key]() : '';
    });
    sheet.appendRow(row);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}
