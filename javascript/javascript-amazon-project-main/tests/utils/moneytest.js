import { formatCurrency } from "../../scripts/utils/money.js";

describe('test suite: formatCurrency',
  ()=>{
    it('canvert cent into dollars',()=>{
      expect(formatCurrency(2095)).toEqual('20.95');
    });

    it('test eage case of 0',()=>{
      expect(formatCurrency(0)).toEqual('0.00');
    });


    it('test eage case of round .5',()=>{
      expect(formatCurrency(2000.5)).toEqual('20.01');
    });

    it('test eage case of round .4',()=>{
      expect(formatCurrency(2000.4)).toEqual('20.00');
    });
  });

