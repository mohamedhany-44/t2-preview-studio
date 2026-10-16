import {describe,it,expect} from 'vitest';
import {cartTotals,shippingFee,demoCatalog,paymentBreakdown} from '@/features/storefront/catalog';
describe('T2 demo catalog and arithmetic',()=>{
 it('contains 12 explicitly separated fixtures',()=>{expect(demoCatalog).toHaveLength(12)});
 it('matches Cairo exactly and treats Giza as another governorate',()=>{expect(shippingFee('cairo')).toBe(100);expect(shippingFee('giza')).toBe(150);expect(shippingFee('not-cairo')).toBe(0);expect(shippingFee('')).toBe(0)});
 it('calculates quantity, demo discount and shipping to obtain the full order total',()=>{const lines=[{productId:'relaxed-jacket',size:'M',color:'sand',quantity:2}];expect(cartTotals(lines,'cairo',true)).toEqual({subtotal:1780,saving:178,shipping:100,total:1702});expect(cartTotals(lines,'giza',true).total).toBe(1752);expect(cartTotals([],'cairo',true).total).toBe(0)});
 it('deducts the COD deposit from the discounted total including shipping',()=>{const total=cartTotals([{productId:'relaxed-jacket',size:'M',color:'sand',quantity:2}],'cairo',true).total;expect(paymentBreakdown(total)).toEqual({onlineTotal:1702,deposit:150,balance:1552});expect(paymentBreakdown(1000)).toEqual({onlineTotal:1000,deposit:150,balance:850})});
 it('caps deposits at small totals and never shows negative balances',()=>{expect(paymentBreakdown(100)).toEqual({onlineTotal:100,deposit:100,balance:0});expect(paymentBreakdown(0)).toEqual({onlineTotal:0,deposit:0,balance:0});expect(paymentBreakdown(150).balance).toBe(0)});
});