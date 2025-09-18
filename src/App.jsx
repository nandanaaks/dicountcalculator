import { Button, Form } from 'react-bootstrap'
import './App.css'
import { useState } from 'react';

function App() {

  // states to store user inputs and calculated amounts
  const [price, setPrice] = useState('')
  const [discountPercentage, setDiscountPercentage] = useState('');
  const [finalPrice, setFinalPrice] = useState('');
  const [saved, setSaved] = useState('')

  // when calculate button clicked
  const handleCalculate = () => {
    if (price && discountPercentage) {
      const discountAmount = (price * discountPercentage) / 100;
      const finalAmount = price - discountAmount;

      // update values with calculated values
      setSaved(discountAmount);
      setFinalPrice(finalAmount);

    }
   
  }

  // when reset button clicked
  const handleReset = () => {
    setPrice('')
    setDiscountPercentage('')
    setFinalPrice('')
    setSaved('')
  }

  // when user input amount 
  const handlePrice = (amount) => {
    // console.log("Price:", amount.target.value);
    setPrice(amount.target.value)

  }
  // when user input discount percentage
  const handleDiscount = (discount) => {
    // console.log(discount.target.value);
    setDiscountPercentage(discount.target.value)
  }


  return (
    <div className='d-flex justify-content-center align-items-center' style={{ height: "100vh", backgroundColor:"rgba(180, 197, 228, 0.43)"}}
    >
      <div className="p-4 shadow bg-white" style={{ maxWidth: "500px", margin: "50px auto", borderRadius: "8px" }}>
        <h1 className='text-center mb-4' style={{ color: "rgba(28, 63, 128, 1)" }} >Discount Calculator</h1>

        <Form style={{ width: "100%" }}>

          <Form.Group className="mb-3">
            <Form.Label className='text-black'>Original Price</Form.Label>
            <Form.Control type="number" placeholder="Enter Price" value={price} onChange={handlePrice} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className='text-black'>Discount (%)</Form.Label>
            <Form.Control type="number" placeholder="Enter Discount %" value={discountPercentage} onChange={handleDiscount} />
          </Form.Group>

          <div className='d-flex justify-content-between my-4'>
            <Button variant="success" onClick={handleCalculate}>Calculate</Button>
            <Button variant="danger" onClick={handleReset}>Reset</Button>
          </div>

          <div className="mt-5 d-flex justify-content-between">
            <h5 className="text-secondary">Price after Discount : <br /><span className="text-primary">₹{finalPrice}</span></h5>
            <h5 className="text-secondary">You Saved : <br /> <span className="text-primary">₹{saved}</span></h5>
          </div>
        </Form>

      </div>

    </div>
  )
}

export default App
