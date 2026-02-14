// Total Sales
fetch("http://localhost:3000/api/total-sales")
.then(res => res.json())
.then(data => {
    document.getElementById("totalSales")
    .innerText = data[0].total_sales;
});


// Total Profit
fetch("http://localhost:3000/api/total-profit")
.then(res => res.json())
.then(data => {
    document.getElementById("totalProfit")
    .innerText = data[0].total_profit;
});

// Monthly Chart
fetch("http://localhost:3000/api/monthly-sales")
.then(res => res.json())
.then(data => {

    const labels = data.map(item => item.month);
    const values = data.map(item => item.monthly_sales);

    new Chart(document.getElementById("monthlyChart"), {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Monthly Sales",
                data: values
            }]
        }
    });
});
//Total Orders
fetch("http://localhost:3000/api/total-orders")
.then(res => res.json())
.then(data => {
    document.getElementById("totalOrders")
    .innerText = data[0].total_orders;
});

// Profit Margin
fetch("http://localhost:3000/api/profit-margin")
.then(res => res.json())
.then(data => {

    const margin = parseFloat(data[0].profit_margin);

    if (!isNaN(margin)) {
        document.getElementById("profitMargin")
        .innerText = margin.toFixed(2) + "%";
    } else {
        document.getElementById("profitMargin")
        .innerText = "0%";
    }

});

//Region Chart
fetch("http://localhost:3000/api/sales-by-region")
.then(res => res.json())
.then(data => {

    const labels = data.map(item => item.region);
    const values = data.map(item => item.total_sales);

    new Chart(document.getElementById("regionChart"), {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Sales by Region",
                data: values
            }]
        }
    });
});
//Category Chart
fetch("http://localhost:3000/api/sales-by-category")
.then(res => res.json())
.then(data => {

    const labels = data.map(item => item.category);
    const values = data.map(item => item.total_sales);

    new Chart(document.getElementById("categoryChart"), {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Sales by Category",
                data: values
            }]
        }
    });
});

