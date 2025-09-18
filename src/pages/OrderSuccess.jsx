// React example (order-success page)
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

function OrderSuccess() {
  const { search } = useLocation();

  useEffect(() => {
    const query = new URLSearchParams(search);
    const payment_id = query.get('payment_id');
    const payment_request_id = query.get('payment_request_id');

    if (payment_id && payment_request_id) {
      axios.post('http://localhost:5000/api/auth/order-success', { payment_id, payment_request_id })
        .then(res => console.log(res.data))
        .catch(err => console.error(err));
    }
  }, [search]);

  return <h1>Thank you for your order!</h1>;
}

export default OrderSuccess;
