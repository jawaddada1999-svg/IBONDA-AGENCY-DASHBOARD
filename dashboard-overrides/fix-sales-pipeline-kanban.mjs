import fs from 'node:fs';
import path from 'node:path';

const projectDir = process.argv[2];
if (!projectDir) throw new Error('Project directory argument is required.');

const file = path.join(projectDir, 'src/components/sections/PipelineSection.tsx');
let source = fs.readFileSync(file, 'utf8');

const grid = '      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-start">';
if (!source.includes(grid)) throw new Error('Could not find the sales pipeline Kanban grid.');

source = source.replace(
  grid,
  `      <div className="w-full min-w-0 max-w-full overflow-x-auto overflow-y-hidden pb-2 touch-pan-x touch-pan-y" style={{ WebkitOverflowScrolling: 'touch' }}>
        <div className="flex w-max min-w-full items-start gap-4 pb-2">`
);

const columnClass = 'className={`rounded-2xl border overflow-hidden card-surface transition-all flex flex-col ${';
if (!source.includes(columnClass)) throw new Error('Could not find the Kanban column container.');
source = source.replace(
  columnClass,
  'className={`w-[300px] min-w-[300px] max-w-[300px] shrink-0 rounded-2xl border overflow-hidden card-surface transition-all flex flex-col ${'
);

const listClass = 'className="p-3 space-y-3 max-h-[540px] overflow-y-auto"';
if (!source.includes(listClass)) throw new Error('Could not find the fixed-height Kanban card list.');
source = source.replace(listClass, 'className="p-3 space-y-3 flex-1 min-h-0"');

const boardEnd = '      </div>\n\n      {/* Quick Note Modal */}';
if (!source.includes(boardEnd)) throw new Error('Could not find the end of the Kanban board.');
source = source.replace(
  boardEnd,
  `        </div>
      </div>

      <div className="flex justify-end pt-1 pb-3">
        <button
          type="button"
          onClick={() => setQuickModal('lead')}
          className="h-10 px-5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 btn-primary"
        >
          <span aria-hidden="true">+</span>
          <span>{t.leads.addLead}</span>
        </button>
      </div>

      {/* Quick Note Modal */}`
);

fs.writeFileSync(file, source, 'utf8');
console.log('Kanban now uses a horizontal scrolling row, natural page-height vertical scrolling, full-height cards, and an add-lead button after the board.');
