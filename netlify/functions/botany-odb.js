const { createSubjectHandler } = require('./lib/subject-page');

exports.handler = createSubjectHandler({
  page: 'botany',
  htmlFile: 'botany.html',
  courseName: 'BSc Botany Honours Notes'
});
