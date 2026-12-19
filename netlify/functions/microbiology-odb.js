const { createSubjectHandler } = require('./lib/subject-page');

exports.handler = createSubjectHandler({
  page: 'microbiology',
  htmlFile: 'microbiology.html',
  courseName: 'BSc Microbiology Honours Notes'
});
