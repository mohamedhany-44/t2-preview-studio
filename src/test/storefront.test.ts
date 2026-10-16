import {describe,it,expect} from 'vitest';
import {cartTotals,shippingFee,demoCatalog} from '@/features/storefront/catalog';
describe('T2 demo catalog and arithmetic',()=>{
 it('contains 12 explicitly separated fixtures',()=>{expect(demoCatalog).toHaveLength(12)});
 it('matches Cairo exactly and treats Giza as another governorate',()=>{expect(shippingFee('cairo')).toBe(100);expect(shippingFee('giza')).toBe(150);expect(shippingFee('not-cairo')).toBe(0);expect(shippingFee('')).toBe(0)});
 it('calculates quantity, demo discount and shipping without deducting an unconfirmed deposit',()=>{const lines=[{productId:'relaxed-jacket',size:'M',color:'sand',quantity:2}];expect(cartTotals(lines,'cairo',true)).toEqual({subtotal:1780,saving:178,shipping:100,total:1702});expect(cartTotals(lines,'giza',true).total).toBe(1752);expect(cartTotals([],'cairo',true).total).toBe(0)});
});