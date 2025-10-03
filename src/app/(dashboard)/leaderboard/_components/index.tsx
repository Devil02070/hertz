import RewardHeader from './rewards-header';
import Stats from './stats';
import LeaderBoardTable from './leaderboard-table';

function LeaderBoard() {
    return (
        <div className=' space-y-8'>
            <RewardHeader />
            <Stats />
            <LeaderBoardTable />
        </div>
    );
}

export default LeaderBoard;