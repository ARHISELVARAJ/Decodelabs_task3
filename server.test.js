const request = require('supertest');
const app = require('./server');
const db = require('./database');

beforeAll((done) => {
    db.run('DELETE FROM users', done);
});

afterAll((done) => {
    db.close(done);
});

describe('User API', () => {
    let userId;

    it('should create a new user', async () => {
        const res = await request(app)
            .post('/users')
            .send({ name: 'Alice', email: 'alice@example.com' });
        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('id');
        expect(res.body.name).toBe('Alice');
        userId = res.body.id;
    });

    it('should not create a user with duplicate email', async () => {
        const res = await request(app)
            .post('/users')
            .send({ name: 'Alice 2', email: 'alice@example.com' });
        expect(res.statusCode).toEqual(500);
    });

    it('should fetch all users', async () => {
        const res = await request(app).get('/users');
        expect(res.statusCode).toEqual(200);
        expect(res.body.length).toBeGreaterThan(0);
    });

    it('should fetch a single user', async () => {
        const res = await request(app).get(`/users/${userId}`);
        expect(res.statusCode).toEqual(200);
        expect(res.body.name).toBe('Alice');
    });

    it('should update a user', async () => {
        const res = await request(app)
            .put(`/users/${userId}`)
            .send({ name: 'Alice Updated', email: 'alice.updated@example.com' });
        expect(res.statusCode).toEqual(200);
        expect(res.body.name).toBe('Alice Updated');
    });

    it('should delete a user', async () => {
        const res = await request(app).delete(`/users/${userId}`);
        expect(res.statusCode).toEqual(200);
        
        const fetchRes = await request(app).get(`/users/${userId}`);
        expect(fetchRes.statusCode).toEqual(404);
    });
});
