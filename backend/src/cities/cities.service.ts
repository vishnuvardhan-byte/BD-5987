// import { Inject, Injectable, NotFoundException } from '@nestjs/common';
// import { CreateCityDto } from './dto/create-city.dto';
// // import { CreateCityDto } from './dto/create-city.dto';
// import { UpdateCityDto } from './dto/update-city.dto';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { City } from './entities/city.entity';
// @Injectable()
// export class CitiesService {
//   constructor(
//     @InjectRepository(City)
//     private readonly cityRepository: Repository<City>,
//   ) {}

//   async create(createCityDto: CreateCityDto) {
//     const city = this.cityRepository.create(createCityDto);
//     return await this.cityRepository.save(city);
//   }

//   async findAll() {
//     return await this.cityRepository.find();
//   }

//   async findOne(id: number) {
//     return await this.cityRepository.findOne({ where: { id } });
//   }

//   async update(id: number, updateCityDto: UpdateCityDto) {
//     const city = await this.findOne(id);
//     if (!city) {
//       // throw new NotFoundException();
//       return 'User not found';
//     }

//     Object.assign(city, updateCityDto);
//     return await this.cityRepository.save(city);
//   }

//   async remove(id: number) {
//     const city = await this.findOne(id);
//     if (!city) {
//       // throw new NotFoundException();
//       return 'User Not Found';
//     }

//     return await this.cityRepository.remove(city);
//   }
// }

import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCityDto } from './dto/create-city.dto';
import { UpdateCityDto } from './dto/update-city.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { City } from './entities/city.entity';

@Injectable()
export class CitiesService {
  constructor(
    @InjectRepository(City)
    private readonly cityRepository: Repository<City>,
  ) {}

  async create(createCityDto: CreateCityDto) {
    try {
      const city = this.cityRepository.create(createCityDto);
      return await this.cityRepository.save(city);
    } catch (error) {
      throw error;
    }
  }

  async findAll() {
    try {
      return await this.cityRepository.find();
    } catch (error) {
      throw error;
    }
  }

  async findOne(id: number) {
    try {
      return await this.cityRepository.findOne({ where: { id } });
    } catch (error) {
      throw error;
    }
  }

  async update(id: number, updateCityDto: UpdateCityDto) {
    try {
      const city = await this.findOne(id);
      if (!city) {
        return 'User not found';
      }

      Object.assign(city, updateCityDto);
      return await this.cityRepository.save(city);
    } catch (error) {
      throw error;
    }
  }

  async remove(id: number) {
    try {
      const city = await this.findOne(id);
      if (!city) {
        return 'User Not Found';
      }

      return await this.cityRepository.remove(city);
    } catch (error) {
      throw error;
    }
  }
}
