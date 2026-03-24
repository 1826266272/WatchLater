import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  "https://fbzjvswlfgmehuxnhsgj.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZiemp2c3dsZmdtZWh1eG5oc2dqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQzMzUyODAsImV4cCI6MjA4OTkxMTI4MH0.d3IFfapNTI2S5O3IccJ2_lD-SwNWdMJN9mgDaUS2goI"
);

export default supabase