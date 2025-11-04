
import { Formik, FormikErrors } from 'formik';
import React from 'react'
import { useDispatch } from 'react-redux';
import { updateUserBioDataApi } from '../../../../../../../redux/actions';
import { learningPathData } from '../../../../../../utils/learningPathData';
import Button from '../../../../../elements/button';
import Select from '../../../../../elements/select';
import Spinner from '../../../../../elements/spinner';

type InitialProps = {
    learningPath: string;
};

type Props = {
    data: any;
    handleChangeStep: (currentStep: string, nextStep: string, data: object) => void
}

const Stage4 = ({ data, handleChangeStep }: Props) => {
    const dispatch = useDispatch()

    const initialValues: InitialProps = {
        learningPath: "",
    }

    const validate = (values: InitialProps) => {
        const errors: FormikErrors<InitialProps> = {};

        if (!values.learningPath) {
            errors.learningPath = "Required"
        }
        return errors;
    };

    return (
        <Formik
            initialValues={initialValues}
            validate={validate}
            onSubmit={async (values, { setSubmitting }) => {
                setSubmitting(true);
                const payload = {
                    ...data,
                    step4: {
                        ...values
                    }
                }

                let newPayload: any = {}
                // Extract all object in each step i.e step1 - step4
                for (let name in payload) {
                    newPayload = {
                        ...newPayload,
                        ...payload[name]
                    }
                }

                // Convert to lowercase
                let finalPayload = {}
                for (let value in newPayload) {
                    finalPayload = {
                        ...finalPayload,
                        [value]: newPayload[value]?.toLowerCase()
                    }
                }

                const resp = await dispatch<any>(updateUserBioDataApi(finalPayload));

                if (resp?.success) {
                    handleChangeStep("step4", "complete", values);
                }
                setSubmitting(false);
            }}
        >
            {({
                values,
                errors,
                handleChange,
                handleSubmit,
                handleBlur,
                isSubmitting
            }) => (
                <form onSubmit={handleSubmit}>

                    <div className="">
                        <Select
                            label="Which of these are you interested in learning?"
                            name="learningPath"
                            value={values.learningPath}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            options={
                                <>
                                    {
                                        learningPathData.map(path => <option
                                            key={path.id}
                                            value={path.name}
                                        >
                                            {path.name}
                                        </option>)
                                    }
                                </>
                            }
                            error={errors.learningPath}
                        />
                    </div>

                    <div className="flex justify-end mt-16 lg:mt-24 mb-8">
                        <Button
                            disabled={isSubmitting}
                            type='submit'
                            buttonStyle='primary'
                            name={isSubmitting ? <Spinner /> : "SUBMIT"}
                        />
                    </div>
                </form>
            )}
        </Formik>
    )
}

export default Stage4