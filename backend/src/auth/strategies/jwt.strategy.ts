import { Injectable, UnauthorizedException } from '@nestjs/common';

import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

import type { JwtPayload } from '../types/jwt-payload.type.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),

      secretOrKey: config.getOrThrow<string>('JWT_SECRET'),

      issuer: config.getOrThrow<string>('JWT_ISSUER'),

      audience: config.getOrThrow<string>('JWT_AUDIENCE'),

      algorithms: ['HS256'],

      ignoreExpiration: false,
    });
  }

  validate(payload: JwtPayload): JwtPayload {
    if (typeof payload.sub !== 'string' || !payload.sub) {
      throw new UnauthorizedException('Invalid token');
    }

    return {
      sub: payload.sub,
    };
  }
}
