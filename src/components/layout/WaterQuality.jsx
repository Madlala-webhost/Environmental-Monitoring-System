import { Chart as ChartJS, ArcElement, Tooltip, Legend  } from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

function WaterQuality({WQStatus}) {
    console.log("Recieved data status in line", WQStatus)
    console.log("WQStatus object:", WQStatus)
    const labels = {
        time: WQStatus.time
    }
    const data = {
        labels: labels.time,
        datasets: [
            {
                label: 'Water Quality Status',
                data: WQStatus.values,
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
            },
        ],
    }
    return (
        <div>
            <Line data={data} options={{ responsive: true }} plugins={{ legend: { display: true }, position: 'top' }}/>
        </div>
    );
}
