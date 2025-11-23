import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { Task } from './task.service';

@Injectable({
  providedIn: 'root',
})
export class ExportService {

  exportTasksToPDF(tasks: Task[]): void {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    // Encabezado
    doc.setFillColor(196, 30, 58); // Rojo FESC
    doc.rect(0, 0, pageWidth, 25, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('Reporte de Tareas - Tablero Kanban FESC', pageWidth / 2, 15, { align: 'center' });

    const head = [['Título', 'Estado', 'Prioridad', 'Asignado a', 'Fecha Vencimiento']];
    const body = tasks.map(task => [
      task.title,
      this.getStatusLabel(task.status),
      task.priority,
      task.assignee,
      new Date(task.dueDate).toLocaleDateString(),
    ]);

    (autoTable as any)(doc, {
      head: head,
      body: body,
      startY: 30,
      headStyles: {
        fillColor: [22, 22, 22], // Negro
        textColor: [255, 255, 255],
        fontStyle: 'bold',
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245],
      },
      styles: {
        cellPadding: 3,
        fontSize: 9,
        valign: 'middle',
        overflow: 'linebreak',
      },
      didDrawPage: (data: any) => {
        // Footer
        const pageCount = doc.getNumberOfPages();
        doc.setFontSize(10);
        doc.setTextColor(150);
        doc.text(
          `Página ${data.pageNumber} de ${pageCount}`,
          pageWidth / 2,
          doc.internal.pageSize.getHeight() - 10,
          { align: 'center' }
        );
      },
    });

    doc.save('reporte-tareas-fesc.pdf');
  }

  exportTasksToExcel(tasks: Task[]): void {
    const data = tasks.map((task) => ({
      'Título': task.title,
      'Descripción': task.description,
      'Estado': this.getStatusLabel(task.status),
      'Prioridad': task.priority,
      'Asignado a': task.assignee,
      'Fecha de Vencimiento': new Date(task.dueDate).toLocaleDateString(),
      'Creado en': new Date(task.createdAt).toLocaleString(),
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Tareas');

    // Ajustar ancho de columnas
    worksheet['!cols'] = [
      { wch: 30 }, { wch: 40 }, { wch: 15 }, { wch: 12 },
      { wch: 20 }, { wch: 18 }, { wch: 18 },
    ];

    XLSX.writeFile(workbook, 'reporte-tareas-fesc.xlsx');
  }

  private getStatusLabel(status: string): string {
    switch (status) {
      case 'todo': return 'Por Hacer';
      case 'in-progress': return 'En Progreso';
      case 'done': return 'Completado';
      default: return status;
    }
  }
}