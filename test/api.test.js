




const chai = require('chai');
const chaiHttp = require('chai-http');
const expect = chai.expect;
const path = require('path');
let serverInstance;
let serverUrl = 'http://localhost:3000';

const testData = require('./api.testdata.json');

chai.use(chaiHttp);

before((done) => {
  // Start the server programmatically
  const serverPath = path.join(__dirname, '../dist/server.js');
  serverInstance = require('child_process').spawn('node', [serverPath], {
    stdio: 'inherit',
    shell: false
  });
  // Wait a moment to ensure server is up
  setTimeout(done, 1000);
});

after((done) => {
  if (serverInstance) {
    serverInstance.kill();
  }
  done();
});

describe('Calculator API', () => {
  testData.forEach((test) => {
    it(test.desc, (done) => {
      chai.request(serverUrl)
        .post('/api/calculate')
        .send({ a: test.a, b: test.b, op: test.op })
        .end((err, res) => {
          expect(res).to.have.status(200);
          expect(res.body.result).to.equal(test.expected);
          done();
        });
    });
  });
});

