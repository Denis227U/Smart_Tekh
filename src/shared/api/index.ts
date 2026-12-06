export { default as prisma } from './prisma/client';

export type { Product as PrismaProduct } from './prisma/generated/client';
export type { Category as PrismaCategory } from './prisma/generated/client';
export type { PickupPoint as PrismaPickupPoint } from './prisma/generated/client';
export type { PromoBanner as PrismaPromoBanner } from './prisma/generated/client';

export type { ProductSelect as PrismaProductSelect } from './prisma/generated/models';
export type { ProductWhereInput as PrismaProductWhereInput } from './prisma/generated/models';
export type { ProductOrderByWithRelationInput as PrismaProductOrderByWithRelationInput } from './prisma/generated/models';
