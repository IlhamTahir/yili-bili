import { Module } from '@nestjs/common';
import {CoreModule} from "@ilhamtahir/nest-core";


@Module({
  imports: [CoreModule.forRoot()],
  controllers: [],
  providers: [],
})
export class AppModule {}
