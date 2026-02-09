import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { login } from './helpers/auth.helper';
const cookieParser = require('cookie-parser');

describe('Vehicule E2E', () => {
  let app: INestApplication;
  let adminToken: string;
  let employeeToken: string;
  let clientToken: string;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = module.createNestApplication();
    app.setGlobalPrefix('app');
    app.use(cookieParser());    
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }));
    await app.init();

    // Login as different roles
    adminToken = await login(app, 'admin', 'admin123');
    employeeToken = await login(app, 'employee1', 'employee123');
    clientToken = await login(app, 'client1', 'client123');
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /vehicules', () => {
    it('should return all vehicules for authenticated user', async () => {
      const res = await request(app.getHttpServer())
        .get('/app/vehicules')
        .set('Cookie', `jwt=${adminToken}`)
        .expect(200);

      expect(Array.isArray(res.body)).toBe(true);
    });

    it('should fail without authentication', async () => {
      await request(app.getHttpServer())
        .get('/app/vehicules')
        .expect(401);
    });
  });

  describe('GET /app/vehicules/:id', () => {
    it('should return a vehicule by id', async () => {
      const res = await request(app.getHttpServer())
        .get('/app/vehicules/1')
        .set('Cookie', `jwt=${adminToken}`)
        .expect(200);

      expect(res.body).toHaveProperty('id', 1);
      expect(res.body).toHaveProperty('matricule');
    });

    it('should return 404 for non-existent vehicule', async () => {
      await request(app.getHttpServer())
        .get('/app/vehicules/99999')
        .set('Cookie', `jwt=${adminToken}`)
        .expect(404);
    });

    it('should fail without authentication', async () => {
      await request(app.getHttpServer())
        .get('/app/vehicules/1')
        .expect(401);
    });
  });

  describe('POST /app/vehicules', () => {
    it('should create a vehicule with admin role', async () => {
      const uniqueMatricule = `TEST-${Date.now()}`;
      const res = await request(app.getHttpServer())
        .post('/app/vehicules')
        .set('Cookie', `jwt=${adminToken}`)
        .send({
          matricule: uniqueMatricule,
          clientId: 1,
        })
        .expect(201);

      expect(res.body).toHaveProperty('id');
      expect(res.body.matricule).toBe(uniqueMatricule);
    });

    it('should fail without authentication', async () => {
      await request(app.getHttpServer())
        .post('/app/vehicules')
        .send({
          matricule: `TEST-${Date.now()}`,
          clientId: 1,
        })
        .expect(401);
    });

    it('should fail with invalid data', async () => {
      await request(app.getHttpServer())
        .post('/app/vehicules')
        .set('Cookie', `jwt=${adminToken}`)
        .send({})
        .expect(400);
    });
  });

  describe('PATCH /app/vehicules/:id', () => {
    it('should update a vehicule', async () => {
      const res = await request(app.getHttpServer())
        .patch('/app/vehicules/1')
        .set('Cookie', `jwt=${adminToken}`)
        .send({
          matricule: 'UPDATED-001',
        })
        .expect(200);

      expect(res.body.matricule).toBe('UPDATED-001');
    });

    it('should return 404 for non-existent vehicule', async () => {
      await request(app.getHttpServer())
        .patch('/app/vehicules/99999')
        .set('Cookie', `jwt=${adminToken}`)
        .send({ matricule: 'TEST' })
        .expect(404);
    });
  });

  describe('DELETE /app/vehicules/:id', () => {
    it('should return 404 for non-existent vehicule', async () => {
      await request(app.getHttpServer())
        .delete('/app/vehicules/99999')
        .set('Cookie', `jwt=${adminToken}`)
        .expect(404);
    });

    it('should fail without authentication', async () => {
      await request(app.getHttpServer())
        .delete('/app/vehicules/1')
        .expect(401);
    });
  });
});
