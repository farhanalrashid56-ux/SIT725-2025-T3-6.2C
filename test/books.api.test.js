const chai = require("chai");
const chaiHttp = require("chai-http");
const expect = chai.expect;

chai.use(chaiHttp);

const app = "http://localhost:3000";

describe("Books API", () => {
  it("should get all books", async () => {
    const res = await chai.request(app).get("/api/books");
    expect(res).to.have.status(200);
    expect(res.body).to.be.an("array");
  });

  it("should return one book by id", async () => {
    const res = await chai.request(app).get("/api/books/b1");
    expect(res).to.have.status(200);
    expect(res.body).to.have.property("id", "b1");
  });

  it("should return 404 for invalid id", async () => {
    const res = await chai.request(app).get("/api/books/invalid");
    expect(res).to.have.status(404);
  });
});
