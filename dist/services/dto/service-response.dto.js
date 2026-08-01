"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServiceResponseDto = exports.CaseStudyDto = exports.SubServiceDto = void 0;
class SubServiceDto {
    id;
    name;
    description;
    benefit;
    image;
}
exports.SubServiceDto = SubServiceDto;
class CaseStudyDto {
    id;
    title;
    slug;
    industry;
    shortDescription;
    mainImage;
    technologies;
    results;
}
exports.CaseStudyDto = CaseStudyDto;
class ServiceResponseDto {
    id;
    title;
    slug;
    icon;
    shortDescription;
    description;
    benefits = [];
    technologies = [];
    industries = [];
    process = [];
    image;
    subServices = [];
    caseStudies = [];
    testimonial;
    order;
}
exports.ServiceResponseDto = ServiceResponseDto;
//# sourceMappingURL=service-response.dto.js.map