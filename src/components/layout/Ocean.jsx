import { Chart as ChartJS, ArcElement, Tooltip, Legend  } from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

function Ocean({OceanStatus}) {
    console.log("Recieved data status in line", OceanStatus)
    console.log("OceanStatus object:", OceanStatus)
    const labels = {
        time: OceanStatus.time
    }
    const data = {
        labels: labels.time,
        datasets: [
            {
                label: 'Ocean Status',
                data: OceanStatus.values,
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
