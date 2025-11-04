import React, { useEffect, useState } from 'react'
import { degrees, PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import download from "downloadjs"
import Button from '../../../../common/components/elements/button';
import Spinner from '../../../../common/components/elements/spinner';
import toast from 'react-hot-toast';
import store from "store";
import { capitalizeFistLetterInSentence } from '../../../../common/utils/capitalizeFirstLetterInSentence';
import moment from "moment"

const GenerateCertificate = () => {
    const user = store.get("launchP_d");
    const [loading, setLoading] = useState(false);
    const [userData, setUserData] = useState<any>({})

    useEffect(() => {
        setUserData(user);
    }, [])


    async function modifyPdf() {
        setLoading(true);

        try {
            const date = new Date();
            const currentDay = moment(date).format("Do");
            const currentMonth = moment(date).format("MMMM");

            const url = '/document/certificate.pdf'
            const existingPdfBytes = await fetch(url).then(res => res.arrayBuffer())

            const pdfDoc = await PDFDocument.load(existingPdfBytes)
            const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica)

            const pages = pdfDoc.getPages()
            const firstPage = pages[0]
            const { width, height } = firstPage.getSize()
            // Certificate Holder's Name
            firstPage.drawText(userData?.firstName + " " + userData?.lastName, {
                x: 300,
                y: height / 2 + 95,
                size: 20,
                font: helveticaFont,
                color: rgb(0, 0, 0)
            })

            // Certificate Holder's Career Path
            firstPage.drawText(capitalizeFistLetterInSentence(userData?.bioData?.learningPath), {
                x: 450,
                y: height / 2 + 50,
                size: 14,
                font: helveticaFont,
                color: rgb(0, 0, 0)
            })

            // Certificate Holder's Awarded day
            firstPage.drawText(currentDay, {
                x: 330,
                y: height / 2 - 90,
                size: 14,
                font: helveticaFont,
                color: rgb(0, 0, 0)
            })

            // Certificate Holder's Awarded month
            firstPage.drawText(currentMonth, {
                x: 515,
                y: height / 2 - 90,
                size: 14,
                font: helveticaFont,
                color: rgb(0, 0, 0)
            })

            setLoading(false)

            const pdfBytes = await pdfDoc.save()

            // Trigger the browser to download the PDF document
            download(pdfBytes, "cs_launchpad_certificate.pdf", "application/pdf");
        } catch (error) {
            toast.error("Error occur generating certificate! Try again later.")
            setLoading(false)
        }

    }

    return (
        <div className='mt-10 mx-auto text-center'>
            {userData?.id &&
                <Button
                    name={loading ? <Spinner /> : "GENERATE CERTIFICATE"}
                    buttonStyle='primary'
                    onClick={() => modifyPdf()}
                />
            }
        </div>
    )
}

export default GenerateCertificate