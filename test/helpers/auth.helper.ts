import request from 'supertest';
import { INestApplication } from '@nestjs/common';

export async function login(
  app: INestApplication,
  account: string,
  password: string,
): Promise<string> {
  const res = await request(app.getHttpServer())
    .post('/app/auth/login')
    .send({ account, password })
    .expect(201);

  // El token viene en la cookie 'jwt'
  const cookies = res.headers['set-cookie'];
  
  if (!cookies) {
    throw new Error('No se recibieron cookies del login');
  }

  const cookieArray = Array.isArray(cookies) ? cookies : [cookies];
  const jwtCookie = cookieArray.find((c: string) => c.startsWith('jwt='));

  if (!jwtCookie) {
    throw new Error('No se encontró la cookie jwt');
  }

  // Extraer el valor del token: "jwt=TOKEN; Path=/; ..." -> "TOKEN"
  const token = jwtCookie.split(';')[0].replace('jwt=', '');
  
  return token;
}