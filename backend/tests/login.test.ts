import { POST } from '@/app/api/user/login/route';
import { NextRequest } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Mock dependencies
jest.mock('@/lib/db');
jest.mock('@/models/User');
jest.mock('bcryptjs');
jest.mock('jsonwebtoken');

describe('Login API', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should return 400 if email or password is missing', async () => {
        const req = new NextRequest('http://localhost/api/user/login', {
            method: 'POST',
            body: JSON.stringify({}),
        });

        const res = await POST(req);
        const data = await res.json();

        expect(res.status).toBe(400);
        expect(data.success).toBe(false);
        expect(data.message).toBe('Email and password are required');
    });

    it('should return 400 if user does not exist', async () => {
        const req = new NextRequest('http://localhost/api/user/login', {
            method: 'POST',
            body: JSON.stringify({ email: 'test@example.com', password: 'password' }),
        });

        (User.findOne as jest.Mock).mockResolvedValue(null);

        const res = await POST(req);
        const data = await res.json();

        expect(res.status).toBe(400);
        expect(data.message).toBe('Invalid email or password');
    });

    it('should return 400 if password does not match', async () => {
        const req = new NextRequest('http://localhost/api/user/login', {
            method: 'POST',
            body: JSON.stringify({ email: 'test@example.com', password: 'password' }),
        });

        (User.findOne as jest.Mock).mockResolvedValue({ password: 'hashedPassword' });
        (bcrypt.compare as jest.Mock).mockResolvedValue(false);

        const res = await POST(req);
        const data = await res.json();

        expect(res.status).toBe(400);
        expect(data.message).toBe('Invalid email or password');
    });

    it('should return 200 and token on successful login', async () => {
        const req = new NextRequest('http://localhost/api/user/login', {
            method: 'POST',
            body: JSON.stringify({ email: 'test@example.com', password: 'password' }),
        });

        const mockUser = {
            _id: '123',
            email: 'test@example.com',
            name: 'Test User',
            password: 'hashedPassword',
        };

        (User.findOne as jest.Mock).mockResolvedValue(mockUser);
        (bcrypt.compare as jest.Mock).mockResolvedValue(true);
        (jwt.sign as jest.Mock).mockReturnValue('mockToken');

        const res = await POST(req);
        const data = await res.json();

        expect(res.status).toBe(200);
        expect(data.success).toBe(true);
        expect(data.message).toBe('Login successful');
        expect(data.user.email).toBe(mockUser.email);

        // Setup cookies mock on response if possible, or just check the result
        // Note: checking cookies on NextResponse in test might be tricky without reading headers
        const setCookieHeader = res.headers.get('set-cookie');
        expect(setCookieHeader).toBeDefined();
        expect(setCookieHeader).toContain('token=mockToken');
    });
});
