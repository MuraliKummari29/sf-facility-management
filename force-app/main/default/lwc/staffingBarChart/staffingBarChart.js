import { LightningElement } from 'lwc';
import { loadScript } from 'lightning/platformResourceLoader';
import CHARTJS from '@salesforce/resourceUrl/chartjs';

export default class StaffingBarChart extends LightningElement {
  chartJsInitialized = false;
  chart;

  renderedCallback() {
    if (this.chartJsInitialized) return;
    this.chartJsInitialized = true;

    // If you uploaded a ZIP, use: loadScript(this, CHARTJS + '/chart.umd.min.js')
    // If you uploaded the single file (recommended), use as-is:
    loadScript(this, CHARTJS)
      .then(() => {
        // Support both v3 (global Chart) and v4 (Chart or Chart.Chart)
        const ChartCtor = window.Chart?.Chart || window.Chart;

        if (!ChartCtor) {
          throw new Error('Chart.js did not expose a constructor on window');
        }

        const canvas = this.template.querySelector('canvas');
        const ctx = canvas.getContext('2d');

        // Demo data – replace with your @wire/Apex data later
        const labels = ['Mon','Tue','Wed','Thu','Fri'];
        const data = [5, 7, 6, 9, 4];

        this.chart = new ChartCtor(ctx, {
          type: 'bar',
          data: {
            labels,
            datasets: [{
              label: 'FTEs',
              data
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: true } },
            scales: { y: { beginAtZero: true } }
          }
        });
      })
      .catch(err => {
        // Surface a helpful error if something goes wrong
        // (shows in App Builder toast/component error dialog)
        // eslint-disable-next-line no-console
        console.error('ChartJS load/init error', err);
        throw err;
      });
  }

  disconnectedCallback() {
    if (this.chart) {
      this.chart.destroy();
      this.chart = undefined;
    }
  }
}