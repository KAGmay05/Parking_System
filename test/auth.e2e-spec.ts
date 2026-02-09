import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Auth E2E', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = module.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('login exitoso', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        account: 'client1',
        password: 'client123',
      })
      .expect(201);

    // Token viene en la cookie 'jwt'
    expect(res.headers['set-cookie']).toBeDefined();
    const cookies = res.headers['set-cookie'];
    const jwtCookie = Array.isArray(cookies) 
      ? cookies.find((c: string) => c.startsWith('jwt='))
      : cookies?.startsWith('jwt=') ? cookies : null;
    expect(jwtCookie).toBeDefined();

    // El body devuelve el usuario, no el token
    expect(res.body).toHaveProperty('id');
    expect(res.body).toHaveProperty('account', 'client1');
  });

  it('login falla: password incorrecto', async () => {
    await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        account: 'client1',
        password: 'malpassword',
      })
      .expect(401);
  });

  it('login falla: cuenta inexistente', async () => {
    await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        account: 'no-existe',
        password: '123',
      })
      .expect(401);
  });
});
