import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';
import { Role } from '../src/role.enum';
import { UserDto } from 'src/users/user.dto';

describe('App (e2e)', () => {
  let app: INestApplication;
  let createdId: number;

  const adminToken =
    'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJPbmxpbmUgSldUIEJ1aWxkZXIiLCJpYXQiOjE3NjQ2ODExMTEsImV4cCI6MTc5NjIxNzExMSwiYXVkIjoid3d3LmV4YW1wbGUuY29tIiwic3ViIjoianJvY2tldEBleGFtcGxlLmNvbSIsIm5hbWUiOiJBbGljZSIsInJvbGUiOiJhZG1pbiJ9.BwHPkHF5D_IFgRig91YakujoGTjceOwco7iNFuzC5ak';
  const userToken =
    'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJPbmxpbmUgSldUIEJ1aWxkZXIiLCJpYXQiOjE3NjQ2ODExMTEsImV4cCI6MTc5NjIxNzExMSwiYXVkIjoid3d3LmV4YW1wbGUuY29tIiwic3ViIjoianJvY2tldEBleGFtcGxlLmNvbSIsIm5hbWUiOiJCb2IiLCJyb2xlIjoidXNlciJ9.gZXJKWDZyoZVC7CU1UkoyCnnH0b8TN6BuSapGEF20xQ';

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /users -> 401 ', async () => {
    await request(app.getHttpServer()).get('/users').expect(401);
  });

  it('GET /users/:id -> 401 ', async () => {
    await request(app.getHttpServer()).get('/users/1').expect(401);
  });

  it('GET /posts/ -> 401 ', async () => {
    await request(app.getHttpServer()).get('/posts').expect(401);
  });

  it('GET /posts/:id -> 401 ', async () => {
    await request(app.getHttpServer()).get('/posts/1').expect(401);
  });

  it('ADMIN POST /users -> 201 create (stores id for later checks)', async () => {
    const payload = { username: 'e2e-created', role: Role.User };
    const res = await request(app.getHttpServer())
      .post('/users')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(payload)
      .expect(201);
    expect(res.body).toHaveProperty('id');
    createdId = (res.body as UserDto).id;
  });

  it('ADMIN GET /users -> 200 list includes created user', async () => {
    const res = await request(app.getHttpServer())
      .get('/users')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(
      (res.body as UserDto[]).some((u: UserDto) => u.id === createdId),
    ).toBeTruthy();
  });

  it('ADMIN GET /users/:id -> 200 get one', async () => {
    const res = await request(app.getHttpServer())
      .get(`/users/${createdId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
    expect(res.body).toHaveProperty('id', createdId);
  });

  it('ADMIN GET /users/:id/posts -> 200 posts (may be empty)', async () => {
    const res = await request(app.getHttpServer())
      .get(`/users/${createdId}/posts`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('ADMIN PUT /users/:id -> 200 update', async () => {
    const payload = { username: 'e2e-updated', role: Role.User };
    const res = await request(app.getHttpServer())
      .put(`/users/${createdId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send(payload)
      .expect(200);
    expect(res.body).toHaveProperty('username', 'e2e-updated');
  });

  it('ADMIN DELETE /users/:id -> 2xx delete', async () => {
    await request(app.getHttpServer())
      .delete(`/users/${createdId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect((res) => {
        if (res.status < 200 || res.status >= 300)
          throw new Error(`Expected 2xx, got ${res.status}`);
      });
  });

  it('USER GET /users -> 403 (list is admin-only)', async () => {
    await request(app.getHttpServer())
      .get('/users')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(403);
  });

  it('USER POST /users -> 403', async () => {
    await request(app.getHttpServer())
      .post('/users')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ username: 'x' })
      .expect(403);
  });

  it('USER GET /users/1 -> 200 (public GET)', async () => {
    await request(app.getHttpServer())
      .get('/users/1')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(200);
  });

  it('USER GET /users/1/posts -> 200 (public GET)', async () => {
    await request(app.getHttpServer())
      .get('/users/1/posts')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(200);
  });

  it('USER PUT /users/1 -> 403', async () => {
    await request(app.getHttpServer())
      .put('/users/1')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ username: 'x' })
      .expect(403);
  });

  it('USER DELETE /users/1 -> 403', async () => {
    await request(app.getHttpServer())
      .delete('/users/1')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(403);
  });
});
