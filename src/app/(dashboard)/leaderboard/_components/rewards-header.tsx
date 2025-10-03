import { H2 } from "@/components/typography";
import { Button } from "@/components/ui/button";
import { CircleQuestionMark } from "lucide-react";


function RewardHeader() {
    return (
        <section className="flex justify-between items-center">
            <div className="flex gap-2 items-center">
                <H2>Rewards</H2>
                <CircleQuestionMark size={15} className="mt-1" />
            </div>

            {/* buttons */}

            <div className="flex gap-2 items-center">
                <Button variant={"outline"}>
                    Use code
                </Button>
                <Button>
                    Invite Friends
                </Button>
            </div>
        </section>
    );
}

export default RewardHeader;