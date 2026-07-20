import {   Request,  Response } from 'express';
import { SpecialtyService } from './specialty.service';
import { catchAsync } from '../../shared/catchAsync';
import { sendResponse } from '../../shared/sendResponse';

const createSpecialty = catchAsync(async (req: Request, res: Response) => {
    const payload = req.body;
    const result = await SpecialtyService.createSpecialty(payload);
    sendResponse(res, {
        httpStatusCode: 201,
        message: "Specialty created successfully",
        data: result,
        success: true
    });
});

const getAllSpecialties = catchAsync(async (req: Request, res: Response) => {
    const result = await SpecialtyService.getAllSpecialties();
    sendResponse(res, {
        httpStatusCode: 200,
        message: "Specialties retrieved successfully",
        data: result,
        success: true
    });
});

const deleteSpecialty = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await SpecialtyService.deleteSpecialty(id as string);
    sendResponse(res, {
        httpStatusCode: 200,
        message: "Specialty deleted successfully",
        data: result,
        success: true
    });
});


export const SpecialtyController = {
    createSpecialty,
    getAllSpecialties,
    deleteSpecialty
};
