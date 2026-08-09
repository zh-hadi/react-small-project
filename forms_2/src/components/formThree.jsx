import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from "yup";

const lastNameComponent = (
    filed,
) => {
    return (
        <>
            <label htmlFor="">Last Name</label>
            <input type="text"/>
        </>
    );
}

const FormThree = () => {

    const formikPorps = {
        initialValues: {firstname: "", color: ""},
        validationSchema: Yup.object({
            firstname: Yup.string().required('Sorry! this field is required'),
            color: Yup.string().required()
        }),
        onSubmit: (values) => {
            console.log(values)
        }
    };



    return(
        <div className="container">
            <div className="col-md-12 mt-5">
                <Formik {...formikPorps}>
                    {formik => {
                        return (
                            <Form>
                                
                                    <label htmlFor="firstname">First name</label>
                                    <Field 
                                        className="form-control" 
                                        type="text" 
                                        name="firstname"
                                    />

                                    {/* <ErrorMessage name="firstname"/> */}
                                    {formik.errors.firstname && formik.touched.firstname ? 
                                        <span>{formik.errors.firstname}</span>
                                    : null}

                                    <hr className='mb-4'/>
                                    <label htmlFor="color">Select Color</label>
                                    <Field
                                        as="select"
                                        name="color"
                                        className="customer-color"
                                    >
                                        <option value="red">Red</option>
                                        <option value="blue">Blue</option>
                                        <option value="green">Green</option>
                                    </Field>
                                    <ErrorMessage name="color"/>

                                    <hr />
                                    <Field 
                                        placeholder="lastname"
                                        name="lastname"
                                        component={lastNameComponent}
                                    />
                                    
                                    <hr className="mb-4" />
                                    <button className="btn btn-primary btn-lg btn-block" type="submit">
                                        Submit
                                    </button>
                            
                            </Form>
                        );
                    }}
                </Formik>
            </div>
        </div>
        
    )
}

export default FormThree;