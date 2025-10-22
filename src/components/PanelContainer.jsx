export default function PanelContainer({idName, leftPanel, rightPanel}) {
  return (
    <div id={idName} className="max-w-7xl mx-auto w-full h-full flex items-center">
      <div className="w-full flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
        <div className="panel-left md:max-w-xl space-y-8">
          {leftPanel && leftPanel}
        </div>
        <div className="panel-right flex-1 rounded-lg">
          {rightPanel && rightPanel}
        </div>
      </div>
    </div>
  )
}
