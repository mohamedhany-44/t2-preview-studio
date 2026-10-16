import {describe,it,expect} from 'vitest';
import {cartTotals,shippingFee,storefrontCatalog,paymentBreakdown} from '@/features/storefront/catalog';
describe('T2 supplied catalog and arithmetic',()=>{
 it('contains seventeen owner-supplied color listings',()=>{expect(storefrontCatalog.products).toHaveLength(17);expect(storefrontCatalog.products.every(p=>p.images?.length)).toBe(true)});
 it('matches Cairo exactly and treats Giza as another governorate',()=>{expect(shippingFee('cairo')).toBe(100);expect(shippingFee('giza')).toBe(150);expect(shippingFee('not-cairo')).toBe(0);expect(shippingFee('')).toBe(0)});
 it('calculates quantity, shipping to obtain the full order total',()=>{const lines=[{productId:'black-leather-jacket',size:'One size',color:'black',quantity:2}];expect(cartTotals(lines,'cairo')).toEqual({subtotal:1900,shipping:100,total:2000});expect(cartTotals(lines,'giza').total).toBe(2050);expect(cartTotals([],'cairo').total).toBe(0)});
 it('deducts the COD deposit from the total including shipping',()=>{const total=cartTotals([{productId:'black-leather-jacket',size:'One size',color:'black',quantity:2}],'cairo').total;expect(paymentBreakdown(total)).toEqual({onlineTotal:2000,deposit:150,balance:1850});expect(paymentBreakdown(1000)).toEqual({onlineTotal:1000,deposit:150,balance:850})});
 it('caps deposits at small totals and never shows negative balances',()=>{expect(paymentBreakdown(100)).toEqual({onlineTotal:100,deposit:100,balance:0});expect(paymentBreakdown(0)).toEqual({onlineTotal:0,deposit:0,balance:0});expect(paymentBreakdown(150).balance).toBe(0)});
});