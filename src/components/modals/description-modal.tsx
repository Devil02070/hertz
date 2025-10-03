"use client"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"

import { H2, P } from "../typography"
import { Checkbox } from "../ui/checkbox"
import Link from "next/link"
import { useState, useEffect } from "react"

export function DescriptionModal() {
    const [open, setOpen] = useState(false)
    const [termsChecked, setTermsChecked] = useState(false)
    const [cookiesChecked, setCookiesChecked] = useState(false)

    useEffect(() => {
        const hasAccepted = localStorage.getItem('disclaimerAccepted')

        if (!hasAccepted) {
            const timer = setTimeout(() => {
                setOpen(true)
            }, 10000)

            return () => clearTimeout(timer)
        }
    }, [])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (termsChecked && cookiesChecked) {
            localStorage.setItem('disclaimerAccepted', 'true')
            setOpen(false)
        }
    }

    const canSubmit = termsChecked && cookiesChecked

    return (
        <Dialog open={open} onOpenChange={(newOpen) => {
            if (!newOpen && !canSubmit) {
                return
            }
            setOpen(newOpen)
        }}>
            <DialogContent showCloseButton={false} className="sm:max-w-[425px]" onInteractOutside={(e) => {
                if (!canSubmit) {
                    e.preventDefault()
                }
            }} onEscapeKeyDown={(e) => {
                if (!canSubmit) {
                    e.preventDefault()
                }
            }}>
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>
                            <H2 className="text-center">Disclaimer</H2>
                        </DialogTitle>
                        <DialogDescription className="text-center">
                            To proceed, review and accept the following
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 my-4">
                        <div className="flex items-start gap-4">
                            <Checkbox
                                checked={termsChecked}
                                onCheckedChange={(checked) => setTermsChecked(checked === true)}
                            />
                            <P weight="medium">You acknowledge that you have read, understood, and agreed to the <Link href={"#"} className="text-[#BC90F0]">Terms of use and privacy policy.</Link></P>
                        </div>
                        <div className="flex items-start gap-4">
                            <Checkbox
                                checked={cookiesChecked}
                                onCheckedChange={(checked) => setCookiesChecked(checked === true)}
                            />
                            <P weight="medium">This site uses cookies to ensure the best user experience. These cookies are strictly necessary or essential for optimal functionality. By using this site, you agree to the cookie policy.</P>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button
                            type="submit"
                            className="w-full"
                            disabled={!canSubmit}
                        >
                            Accept
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}