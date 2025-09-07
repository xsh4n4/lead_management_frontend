const CreateLead = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Create New Lead</h1>
        <p className="text-muted-foreground">
          Add a new lead to the system
        </p>
      </div>
      
      <div className="bg-card p-8 rounded-lg border border-border text-center">
        <h2 className="text-xl font-semibold mb-2">Lead Creation Form</h2>
        <p className="text-muted-foreground">
          This page will contain the form to create new leads.
        </p>
      </div>
    </div>
  )
}

export default CreateLead

