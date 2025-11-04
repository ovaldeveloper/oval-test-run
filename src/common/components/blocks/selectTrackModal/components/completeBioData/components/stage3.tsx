
import { Formik, FormikErrors } from 'formik';
import React, { useState } from 'react'
import { countriesAndStates } from '../../../../../../utils/countriesAndStates';
import Button from '../../../../../elements/button';
import Input2 from '../../../../../elements/input2';
import Radio from '../../../../../elements/radio';
import Select from '../../../../../elements/select';

type InitialProps = {
    country: string;
    state: string;
    city: string;
    religion: string;
};

type Props = {
    handleChangeStep: (currentStep: string, nextStep: string, data: object) => void
}

const Stage3 = ({ handleChangeStep }: Props) => {
    const [states, setStates] = useState<{name: string}[] | undefined>([])
    const initialValues: InitialProps = {
        country: "",
        state: "",
        city: "",
        religion: ""
    }

    const validate = (values: InitialProps) => {
        const errors: FormikErrors<InitialProps> = {};

        if (!values.country) {
            errors.country = "Required"
        }
        if (!values.state) {
            errors.state = "Required"
        }
        return errors;
    };

    return (
        <Formik
            initialValues={initialValues}
            validate={validate}
            onSubmit={async (values, actions) => {
                handleChangeStep("step3", "step4", values);
            }}
        >
            {({
                values,
                errors,
                handleChange,
                handleSubmit,
                handleBlur,
                setFieldValue
            }) => (
                <form onSubmit={handleSubmit}>
                    <div className="">
                        <Select
                            label="What country are you from?"
                            name="country"
                            value={values.country}
                            onChange={(e: any) => {
                                handleChange(e)
                                setStates(countriesAndStates.find(a => a?.country === e.target.value)?.states)
                                setFieldValue("state", "");
                            }}
                            onBlur={handleBlur}
                            options={
                                <>
                                    {
                                        countriesAndStates?.map((country, index) => <option
                                            key={index}
                                            value={country?.country}
                                        >
                                            {country?.country}
                                        </option>)
                                    }
                                </>
                            }
                            error={errors.country}
                        />
                    </div>

                    <div className="">
                        <Select
                            label="What state do you reside in?"
                            name="state"
                            value={values.state}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            options={
                                <>
                                    {
                                        states?.map((d, index) => <option
                                            key={index}
                                            value={d?.name}
                                        >
                                            {d?.name}
                                        </option>)
                                    }
                                </>
                            }
                            error={errors.state}
                        />
                    </div>

                    <div className=''>
                        <Input2
                            label="What city do you reside in?"
                            name="city"
                            value={values.city}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            type='text'
                        />
                    </div>

                    <div className=''>
                        <Radio
                            title="What is your Religion?"
                            name='religion'
                            value={values.religion}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            options={["Christianity", "Islam", "Others"]}
                        />
                    </div>

                    <div className="flex justify-end mt-12 mb-8">
                        <Button
                            type='submit'
                            buttonStyle='primary'
                            name="NEXT"
                        />
                    </div>
                </form>
            )}
        </Formik>
    )
}

export default Stage3