import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Formik, Form, Field, useFormik } from 'formik'
import * as Yup from 'yup';
import { Alert } from 'react-bootstrap';
import { sendMessage } from '../../store/utilty/thank';

const Contact = () => {
    const dispatch = useDispatch();
    const formik = useFormik({
      initialValues: {email: "", firstname: "", lastname: "", message: ''},
      validationSchema: Yup.object({
        email: Yup.string().required(),
        firstname: Yup.string().required(),
        lastname: Yup.string().required(),
        message: Yup.string().required(),
      }),
      onSubmit:(values, {resetForm}) => {
        dispatch(sendMessage(values))
          .unwrap()
          .then(res => {
            console.log(res)
          })
          .catch(error => {
            console.log(error)
          });
      }
    });


  return (
    <>
     <form className='mt-3' onSubmit={formik.handleSubmit}>
      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input 
          type='email'
          className='form-control'
          name="email"
          placeholder='exmail@example.com'
          {...formik.getFieldProps('email')}
        />
        {formik.errors.email && formik.touched.email ? 
          <Alert variant='danger '>
            {formik.errors.email}
          </Alert>
        : null}
      </div>

      <div className="form-group">
        <label htmlFor="firstname">First name</label>
        <input 
          type='text'
          className='form-control'
          name="firstname"
          placeholder='Enter firstname'
          {...formik.getFieldProps('firstname')}
        />
        {formik.errors.firstname && formik.touched.firstname ? 
          <Alert variant='danger '>
            {formik.errors.firstname}
          </Alert>
        : null}
      </div>

      <div className="form-group">
        <label htmlFor="lastname">Last name</label>
        <input 
          type='text'
          className='form-control'
          name="lastname"
          placeholder='Enter lastname'
          {...formik.getFieldProps('lastname')}
        />
        {formik.errors.lastname && formik.touched.lastname ? 
          <Alert variant='danger '>
            {formik.errors.lastname}
          </Alert>
        : null}
      </div>

      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea 
          rows={3}
          className='form-control'
          name="message"
          {...formik.getFieldProps('message')}
        />
        {formik.errors.message && formik.touched.message ? 
          <Alert variant='danger '>
            {formik.errors.message}
          </Alert>
        : null}
      </div>

      <button type="submit" className='btn btn-primary'>
        Send message
      </button>

     </form>
    </>
  )
}

export default Contact