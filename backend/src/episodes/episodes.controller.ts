import { Controller, Get } from '@nestjs/common';

@Controller('episodes')
export class EpisodesController {
    @Get('all')
    findAll() {
        return 'All found episodes';
    }
}
