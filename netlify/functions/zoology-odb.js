const { createSubjectHandler } = require('./lib/subject-page');

exports.handler = createSubjectHandler({
  page: 'zoology',
  htmlFile: 'zoology.html',
  courseName: 'BSc Zoology Honours Notes'
});
