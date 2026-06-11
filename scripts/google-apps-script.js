/**
 * Google Apps Script — HTML Questions → Google Form
 *
 * SETUP:
 * 1. Go to https://script.google.com → New project
 * 2. Paste this entire file
 * 3. Set ADMIN_EMAIL below to your notification email
 * 4. Run createFormFromQuestions() → Authorize → Allow
 * 5. Check Execution log for Form URL
 * 6. In Google Form: Settings → Responses → Get email notifications (optional, backup)
 * 7. Run createSubmitTrigger() once to enable email on each response
 */

const ADMIN_EMAIL = 'your-email@example.com'; // ← CHANGE THIS
const FORM_TITLE = 'Client Feedback Survey';

function createFormFromQuestions() {
  const form = FormApp.create(FORM_TITLE);
  form.setDescription('Please complete all required fields. Your responses help us improve our service.');
  form.setConfirmationMessage('Thank you! Your response has been recorded.');
  form.setAllowResponseEdits(false);
  form.setCollectEmail(true);

  // Short answer — Full Name
  form.addTextItem()
    .setTitle('Full Name')
    .setRequired(true);

  // Short answer — Email (Form also collects respondent email via setCollectEmail)
  form.addTextItem()
    .setTitle('Email Address')
    .setRequired(true);

  // Short answer — Phone
  form.addTextItem()
    .setTitle('Phone Number (optional)')
    .setRequired(false);

  // Multiple choice
  form.addMultipleChoiceItem()
    .setTitle('How did you hear about us?')
    .setChoiceValues(['Google Search', 'Social Media', 'Friend or Family', 'Advertisement', 'Other'])
    .setRequired(true);

  // Checkboxes
  form.addCheckboxItem()
    .setTitle('Which services are you interested in? (Select all that apply)')
    .setChoiceValues(['Consultation', 'Design', 'Development', 'Ongoing Support'])
    .setRequired(true);

  // Dropdown
  form.addListItem()
    .setTitle('Preferred contact method')
    .setChoiceValues(['Email', 'Phone', 'WhatsApp'])
    .setRequired(true);

  // Linear scale 1-5
  form.addScaleItem()
    .setTitle('How would you rate your overall experience? (1 = Poor, 5 = Excellent)')
    .setBounds(1, 5)
    .setRequired(true);

  // Paragraph
  form.addParagraphTextItem()
    .setTitle('Additional comments or questions')
    .setRequired(false);

  // Date
  form.addDateItem()
    .setTitle('Preferred appointment date (optional)')
    .setRequired(false);

  const formUrl = form.getPublishedUrl();
  const editUrl = form.getEditUrl();

  Logger.log('✅ Google Form created!');
  Logger.log('Public URL (share this + use for QR): ' + formUrl);
  Logger.log('Edit URL: ' + editUrl);

  // Save URLs to script properties for trigger
  PropertiesService.getScriptProperties().setProperty('FORM_ID', form.getId());

  return { formUrl, editUrl };
}

function createSubmitTrigger() {
  const formId = PropertiesService.getScriptProperties().getProperty('FORM_ID');
  if (!formId) {
    throw new Error('Run createFormFromQuestions() first.');
  }

  // Remove existing triggers
  ScriptApp.getProjectTriggers().forEach(t => {
    if (t.getHandlerFunction() === 'onFormSubmit') ScriptApp.deleteTrigger(t);
  });

  ScriptApp.newTrigger('onFormSubmit')
    .forForm(FormApp.openById(formId))
    .onFormSubmit()
    .create();

  Logger.log('✅ Email notification trigger created for form: ' + formId);
}

function onFormSubmit(e) {
  const responses = e.response.getItemResponses();
  let body = 'New form response received:\n\n';

  responses.forEach(item => {
    body += item.getItem().getTitle() + ': ' + item.getResponse() + '\n';
  });

  body += '\nTimestamp: ' + e.response.getTimestamp();
  body += '\nRespondent email: ' + (e.response.getRespondentEmail() || 'N/A');

  MailApp.sendEmail({
    to: ADMIN_EMAIL,
    subject: '📋 New Response: ' + FORM_TITLE,
    body: body
  });
}

/** Generate QR code URL (use with any QR generator) */
function getQRCodeUrl() {
  const formId = PropertiesService.getScriptProperties().getProperty('FORM_ID');
  if (!formId) throw new Error('Run createFormFromQuestions() first.');
  const formUrl = FormApp.openById(formId).getPublishedUrl();
  const qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=' + encodeURIComponent(formUrl);
  Logger.log('Form URL: ' + formUrl);
  Logger.log('QR Code URL: ' + qrUrl);
  return { formUrl, qrUrl };
}
