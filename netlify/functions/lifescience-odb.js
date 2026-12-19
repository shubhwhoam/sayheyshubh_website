const { createSubjectHandler } = require('./lib/subject-page');

exports.handler = createSubjectHandler({
  page: 'lifescience',
  htmlFile: 'lifescience.html',
  courseName: 'BSc Life Science Notes'
});
