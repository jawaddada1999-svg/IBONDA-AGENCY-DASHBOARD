import fs from 'node:fs';
import path from 'node:path';

const projectDir = process.argv[2];
if (!projectDir) throw new Error('Project directory argument is required.');

const leadsPath = path.join(projectDir, 'src/components/sections/LeadsSection.tsx');
let source = fs.readFileSync(leadsPath, 'utf8');

const headerButton = /\s*<button\s+type="button"\s+onClick=\{\(\) => \{\s*setEditingLead\(null\);\s*setLeadModalOpen\(true\);\s*\}\}\s+className="h-9 px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1\.5 btn-primary"\s*>\s*<Plus className="h-3\.5 w-3\.5" \/>\s*<span>\{t\.leads\.addLead\}<\/span>\s*<\/button>/;

if (!headerButton.test(source)) {
  throw new Error('Could not find the original add-lead button in the Leads header; no source changes were made.');
}
source = source.replace(headerButton, '');

const drawerMarker = '      <Drawer';
if (!source.includes(drawerMarker)) {
  throw new Error('Could not find the lead details drawer insertion point; no footer button was added.');
}

const footerButton = `      {filteredLeads.length > 0 && (
        <div className="flex justify-end pt-1 pb-2">
          <button
            type="button"
            onClick={() => {
              setEditingLead(null);
              setLeadModalOpen(true);
            }}
            className="h-10 px-5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 btn-primary shadow-sm"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{t.leads.addLead}</span>
          </button>
        </div>
      )}

`;

source = source.replace(drawerMarker, footerButton + drawerMarker);
fs.writeFileSync(leadsPath, source, 'utf8');
console.log('Moved the add-lead action from the section header to the normal-flow footer beneath the leads table.');
