// TEMPERATURE CHART

const tempChartCanvas =
    document.getElementById(
        'temperatureChart'
    );

const temperatureChart =
    new Chart(tempChartCanvas, {

        type: 'line',

        data: {

            labels: [
                '1',
                '2',
                '3',
                '4',
                '5',
                '6'
            ],

            datasets: [

                {
                    label: 'Temperature °C',

                    data: [
                        22,
                        23,
                        24,
                        26,
                        25,
                        27
                    ],

                    borderColor: '#38bdf8',

                    backgroundColor:
                        'rgba(56,189,248,0.2)',

                    tension: 0.4,

                    fill: true
                }

            ]
        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    labels: {
                        color: 'white'
                    }
                }
            },

            scales: {

                x: {

                    ticks: {
                        color: 'white'
                    }
                },

                y: {

                    ticks: {
                        color: 'white'
                    }
                }
            }
        }
    });

// SMOKE CHART

const smokeChartCanvas =
    document.getElementById(
        'smokeChart'
    );

const smokeChart =
    new Chart(smokeChartCanvas, {

        type: 'bar',

        data: {

            labels: [
                'Zone 1',
                'Zone 2',
                'Zone 3',
                'Zone 4'
            ],

            datasets: [

                {
                    label: 'Smoke Levels',

                    data: [
                        12,
                        19,
                        8,
                        14
                    ],

                    backgroundColor: [

                        '#22c55e',
                        '#f59e0b',
                        '#38bdf8',
                        '#dc2626'
                    ]
                }

            ]
        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    labels: {
                        color: 'white'
                    }
                }
            },

            scales: {

                x: {

                    ticks: {
                        color: 'white'
                    }
                },

                y: {

                    ticks: {
                        color: 'white'
                    }
                }
            }
        }
    });

// LIVE DATA SIMULATION

setInterval(() => {

    // TEMPERATURE SENSOR

    if (temperatureSensorEnabled) {

        const newTemp =
            Math.floor(Math.random() * 10) + 20;

        temperatureChart
            .data
            .datasets[0]
            .data
            .push(newTemp);

        temperatureChart
            .data
            .datasets[0]
            .data
            .shift();

        temperatureChart.update();

    }

    // SMOKE SENSOR

    if (smokeSensorEnabled) {

        smokeChart.data.datasets[0].data = [

            Math.floor(Math.random() * 20),

            Math.floor(Math.random() * 20),

            Math.floor(Math.random() * 20),

            Math.floor(Math.random() * 20)

        ];

        smokeChart.update();

    }

}, 5000);

// MODAL ELEMENTS

const chartModal =
    document.getElementById(
        'chartModal'
    );

const closeModal =
    document.getElementById(
        'closeModal'
    );

const expandedCanvas =
    document.getElementById(
        'expandedChart'
    );

let expandedChart = null;

// OPEN CHART FUNCTION

function openExpandedChart(chartType) {

    chartModal.classList.remove(
        'hidden'
    );

    // REMOVE OLD CHART

    if (expandedChart) {

        expandedChart.destroy();
    }

    // TEMPERATURE

    if (chartType === 'temperature') {

        expandedChart =
            new Chart(expandedCanvas, {

                type: 'line',

                data: {

                    labels:
                        temperatureChart
                            .data
                            .labels,

                    datasets: [

                        {
                            label:
                                'Temperature °C',

                            data:
                                temperatureChart
                                    .data
                                    .datasets[0]
                                    .data,

                            borderColor:
                                '#38bdf8',

                            backgroundColor:
                                'rgba(56,189,248,0.2)',

                            tension: 0.4,

                            fill: true
                        }

                    ]
                },

                options: {

                    responsive: true,

                    plugins: {

                        legend: {

                            labels: {
                                color: 'white'
                            }
                        }
                    },

                    scales: {

                        x: {

                            ticks: {
                                color: 'white'
                            }
                        },

                        y: {

                            ticks: {
                                color: 'white'
                            }
                        }
                    }
                }
            });
    }

    // SMOKE

    if (chartType === 'smoke') {

        expandedChart =
            new Chart(expandedCanvas, {

                type: 'bar',

                data: {

                    labels:
                        smokeChart
                            .data
                            .labels,

                    datasets: [

                        {
                            label:
                                'Smoke Levels',

                            data:
                                smokeChart
                                    .data
                                    .datasets[0]
                                    .data,

                            backgroundColor: [

                                '#22c55e',
                                '#f59e0b',
                                '#38bdf8',
                                '#dc2626'
                            ]
                        }

                    ]
                },

                options: {

                    responsive: true,

                    plugins: {

                        legend: {

                            labels: {
                                color: 'white'
                            }
                        }
                    },

                    scales: {

                        x: {

                            ticks: {
                                color: 'white'
                            }
                        },

                        y: {

                            ticks: {
                                color: 'white'
                            }
                        }
                    }
                }
            });
    }

}

// CLICK EVENTS

document
    .getElementById(
        'temperatureChart'
    )
    .addEventListener('click', () => {

        openExpandedChart(
            'temperature'
        );

    });

document
    .getElementById(
        'smokeChart'
    )
    .addEventListener('click', () => {

        openExpandedChart(
            'smoke'
        );

    });

// CLOSE MODAL

closeModal.addEventListener('click', () => {

    chartModal.classList.add(
        'hidden'
    );

    if (expandedChart) {

        expandedChart.destroy();

        expandedChart = null;
    }

});