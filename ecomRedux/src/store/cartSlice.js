import { createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-toastify';

export const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    cartArr: []
  },
  reducers: {
    cartAdd:(state , action)=>{
            let obj = action.payload;
             obj.quantity = 1  //{bed:}
            
                  let find = state.cartArr.find((val)=>val.id ===obj.id );  //if matched it will return same val otherwise return undefined(false condition)
                  console.log(find)
                  if(find){
                      toast.warning("item already added",{position:"top-center"})
                  }
                  else{
                   state.cartArr.push(obj)
                    toast.success("item added successfully",{position:"top-center"})
                  }
    },

    removeItem:(state, action)=>{
            let i = action.payload;
            state.cartArr.splice(i , 1);
            toast.success("item removed successfully",{position:"top-center"})
    },

    incrementQuantity:(state , action)=>{
        console.log(action.payload) // {ele:{} , i}
        let obj = {...action.payload.ele}
        obj.price = obj.price + (obj.price/obj.quantity)  // 300 + (300/3)
                obj.quantity = obj.quantity+1;
                                                                    
                let copyArr = [...state.cartArr] // [{}, {}, {}, {}]
                copyArr[action.payload.i] = obj;   //[ {}, {updated}, {}, {}]

                state.cartArr = copyArr;
                // setcartArr(copyArr)
              toast.success("updated successfully",{position:"top-center"})
    }
  }
})

export const { cartAdd , removeItem ,incrementQuantity } = cartSlice.actions

export default cartSlice.reducer