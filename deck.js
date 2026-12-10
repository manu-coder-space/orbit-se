'use strict';
const areas=['SE & life cycle overview','Life cycle models & concepts','Technical management','Technical processes','Methods & analysis','Application considerations','Systems of systems','SE in practice'];
const groups=['Technical','Technical management','Agreement','Organizational project-enabling'];
const jobs=['Requirements Engineering','System and Decision Analysis','Architecture / Design Development','Systems Integration','Verification and Validation','System Operation and Maintenance','Technical Planning','Technical Monitoring and Control','Acquisition and Supply','Information and Configuration Management','Risk and Opportunity Management','Lifecycle Process Definition and Management','Specialty Engineering','Organizational Project Enabling Activities'];
const exam='https://www.incose.org/certification/start-your-certification/taking-the-exam/',experience='https://www.incose.org/certification/documenting-experience/';
// Public reading links. These are independent exercises, not exam items.
const reading={
  iso:['ISO/IEC/IEEE 15288:2023','https://www.iso.org/standard/81702.html'],
  se:['NASA · Systems engineering','https://www.nasa.gov/reference/systems-engineering-handbook/'],
  design:['NASA · System design','https://www.nasa.gov/reference/4-0-system-design-processes/'],
  build:['NASA · Product realization','https://www.nasa.gov/reference/5-0-product-realization/'],
  tech:['NASA · Technical management','https://www.nasa.gov/reference/6-0-crosscutting-technical-management/'],
  life:['SEBoK · Life cycle models','https://sebokwiki.org/wiki/Life_Cycle_Models'],
  sos:['SEBoK · Systems of systems','https://sebokwiki.org/wiki/Systems_of_Systems_%28SoS%29'],
  work:['INCOSE · Experience areas',experience],
};
// Reading key, concept, clue, explanation, study topic and optional experience index (1-based).
const rows=s=>s.trim().split('\n').map(t=>t.split('|'));
const cards=rows(`
p4.1|Business or mission analysis|A survey team misses faint mineral deposits. Compare new flight paths with a new sensor before buying anything.|The starting point is a gap in mission capability. Different classes of solutions could close it.|3|1
p4.2|Stakeholder needs and requirements definition|Interview the night shift about what they need to make a sampling decision.|The people who act on the results can describe their needs in terms of their work.|3|1
p4.3|System requirements definition|Convert a geologist’s need for prompt data into a maximum delay for each scan.|A technical requirement should make the relevant conditions, trigger and threshold clear.|3|1
p4.4|System architecture definition|Compare processing on the rover with processing at the ground station. Show the data paths in each option.|The major elements and their relationships distinguish these candidate architectures.|3|3
p4.5|Design definition|Specify the hole diameter and screw thread for a mirror bracket.|A machinist needs build details, not just a drawing showing where the bracket goes.|3|3
p4.6|System analysis|Model heat flow through two alternative lens mounts and estimate their peak temperatures.|A prediction can inform a design choice. Making the choice is a separate decision.|3|2
p4.7|Implementation|Machine the bracket from the released drawing.|A defined part becomes a real part before anyone installs it.|3|4
p4.8|Integration|Connect a spectrometer to its controller and check the commands they exchange.|Combining elements exposes problems at interfaces that separate tests may miss.|3|4
p4.9|Verification|Compare measured laser pulse energy with its specified upper limit.|A numerical limit in the specification provides the reference for this check.|3|5
p4.10|Transition|Install an accepted console at the control centre and hand it over to trained staff.|The handover prepares the receiving team to operate and support the product.|3|5
p4.11|Validation|Find out whether a geologist can use the new display to pick a safe sampling site in glare.|The field task and its context are the reference, not just the display specification.|3|5
p4.12|Operation|Run the daily scan sequence and return mineral maps to the field crew.|The system is delivering its intended service.|3|6
p4.13|Maintenance|Replace a worn stage bearing to restore reliable motion.|The crew is restoring a capability that degraded in use.|3|6
p4.14|Disposal|Remove a retired instrument from service and send its batteries to a recycling facility.|End-of-service work can require funds, procedures and facilities planned years earlier.|3|6
p3.1|Project planning|Schedule the vibration trials and assign staff for each shift before the campaign begins.|The plan coordinates tasks, people and facilities before testing starts.|2|7
p3.2|Project assessment and control|Two trials are behind schedule. Compare progress to the plan and redirect the crew.|This activity leads from a comparison to corrective action.|2|8
p3.3|Decision management|Use agreed criteria to select a lens supplier’s design option and record why it won.|A choice that others can revisit should document the alternatives, criteria and reasoning.|2|2
p3.4|Risk management|Estimate the chance of a dust storm and its impact. Assign someone to monitor the forecast.|The team manages an uncertain event before it becomes a problem.|2|11
p3.5|Configuration management|Approve a firmware change and record which builds are compatible with the new board.|Controlling versions and baselines lets others reproduce a working combination.|2|10
p3.6|Information management|Set access and retention rules for the archive of raw spectra.|The archive has to remain available to authorized readers for the right length of time.|2|10
p3.7|Measurement|Define how to count dropped packets and report the rate after every survey.|A consistent definition lets the team compare losses between runs.|2|8
p3.8|Quality assurance|Audit whether the payload team follows the approved calibration procedure.|The audit checks project practice against an agreed procedure, not the accuracy of one detector.|1|8
p1.1|Acquisition|Request bids for a vacuum chamber and choose who will provide it.|The buyer obtains a product or service from a provider.|1|9
p1.2|Supply|Bid to build the chamber and deliver it under the resulting contract.|This activity belongs to the provider side of an agreement.|1|9
p2.1|Life cycle model management|Revise the standard development stages and review criteria used across all missions.|The organization maintains the framework projects use to plan their work.|1|12
p2.2|Infrastructure management|Ensure multiple missions have access to shared clean rooms and vacuum pumps.|The organization provides and maintains the resources projects depend on.|1|14
p2.3|Portfolio management|Decide which proposed missions to fund within the agency’s overall budget.|The choice concerns a set of investments across projects.|1|14
p2.4|Human resource management|Develop a staffing and skills plan for the organization’s future optical teams.|The organization looks ahead to the competencies it will need.|1|14
p2.5|Quality management|Set quality policy and improvement goals for every division.|The organization sets direction. A project audit would instead check how its team applies that direction.|1|14
p2.6|Knowledge management|Capture troubleshooting techniques from retiring specialists for use by future teams.|The aim is to preserve hard-won know-how and put it to use again.|1|14
se|System boundary|A line on a diagram separates the field instrument from its operator and power cart.|External actors may exchange data with the system without being part of it.|0
se|Black box|Treat a detector as a device with light going in and a voltage coming out, ignoring its circuitry.|An external view can capture what is needed without choosing an implementation.|0
se|White box|Open a receiver diagram to inspect the path from the antenna through the amplifier to the decoder.|Use the internal view to explain how the observed system behavior arises.|0
se|Enabling system|A vibration rig supports acceptance checks on Earth but never flies with the satellite.|Plan for supporting systems alongside the system of interest.|0
sos|Operational independence|Each member of a satellite network still has a useful mission alone.|Operational independence concerns useful operation, not who manages the system.|6
sos|Managerial independence|Each contributing service has its own owner and budget.|An owner can change its system on a timetable the larger effort cannot dictate.|6
sos|Emergence|A joint capability exists only through interactions among participating systems.|Study the whole in context. Individual tests alone cannot explain every collective effect.|6
sos|Evolutionary development|Participating systems change on separate release cycles over time.|Expect interactions to change even when no central upgrade is planned.|6
se|Leadership|Set a direction and align people around a shared vision.|Leadership emphasizes change and motivation; management also handles complexity.|7
se|Management|Organize staffing and budgets to handle complexity.|Planning and organizing complement the direction set through leadership.|7
se|Professional ethics|Challenge a dangerous shortcut despite pressure to ship.|The consequences for customers and the public matter even under schedule pressure.|7
se|Mentoring|A senior colleague helps someone learn from hands-on work.|Feedback helps turn practical experience into professional development.|7
life|Decision gate|An approval event that considers evidence before authorizing more work.|Not every milestone is a gate. A gate can also lead to a hold or redirection.|1
life|Concept stage|Explore a need, technology readiness and feasible concepts.|Do not confuse a preliminary idea with a justified selection.|1
life|Development stage|Refine the architecture and realize the initial system.|This stage can include integration and V&V before series production.|1
life|Production stage|Manufacture and inspect repeat units of a defined product.|Production changes can create a need for renewed verification or validation.|1
life|Support stage|Keep a deployed capability available alongside utilization.|Stages can overlap; support need not wait until operation ends.|1
life|Iteration|Revisit requirements and architecture at the same system level.|New information feeds back into earlier work without changing the level of detail.|1
life|Recursion|Apply the same processes at successive levels of a hierarchy.|One level supplies inputs for the next, such as spacecraft to payload.|1
life|Vee model|Link decomposition to integration and plan verification during definition.|Check direction with stakeholders throughout, not just at the final delivery.|1
design|Singular|One requirement contains just one obligation.|Split independent functions so each can be evaluated separately.|3
design|Verifiable|A requirement admits a clear check with a pass or fail outcome.|Words such as quickly need an agreed limit and relevant conditions.|3
design|Rationale|Why a requirement exists and which assumptions explain its values.|The source identifies where it came from. Rationale explains why it matters.|3
design|Viewpoint|Rules for constructing views to address a stakeholder concern.|A view is the resulting representation. The viewpoint sets its conventions.|3
se|Coupling matrix|A grid of dependencies used to group elements for integration.|An N² diagram can help reduce the number of interfaces between groups.|4
build|Big-bang integration|Bring all delivered elements together in a single step.|Big-bang assembly can make faults hard to isolate. Reserve it for simple cases.|3
build|Incremental integration|Add a few elements in a planned sequence and retest after each addition.|Faults are easier to localize, but regression checks and simulators take work.|3
build|Inspection|Visually compare connector markings with a drawing without stimulation.|Examination or simple gauging can be sufficient for static properties.|3
build|Demonstration|Show an interlock responding to a command without quantitative instruments.|Observe the expected behavior rather than measuring a performance value.|3
build|Test|Use instruments to measure a response under controlled stimuli.|The quantitative response distinguishes this from a simple demonstration.|3
build|Analysis|Use a mathematical calculation to predict compliance without touching the item.|The evidence comes from reasoning or a model, not a physical test of the submitted item.|3
tech|Work breakdown structure|A hierarchy of the work to be done on the project.|It organizes tasks; the schedule adds dates and timing relationships.|2
tech|Sensitivity analysis|Vary uncertain assumptions to see whether the preferred option changes.|A ranking that flips easily deserves investigation before commitment.|2
tech|Avoid risk|Redesign to remove the source of a specific threat.|Avoidance removes the exposure instead of reducing its likelihood.|2
tech|Mitigate risk|Keep the risky feature but add shielding to reduce consequences.|Control spends resources to reduce likelihood or impact without removing the source.|2
tech|Transfer risk|Agree that a specialist partner will take responsibility for mitigation.|The agreement reallocates responsibility; the underlying hazard may remain.|2
tech|Accept risk|Consciously retain a known exposure without additional treatment.|An informed choice to live with risk is different from overlooking it.|2
tech|Measure of effectiveness|Judge success from the user’s mission perspective, independent of solution.|An MOE asks whether the operational objective is achieved.|2
tech|Measure of performance|Quantify a system performance attribute needed to achieve an operational goal.|An MOP connects a technical capability to the user outcome it supports.|2
tech|Technical performance measure|Trend a critical design parameter against its planned target as development progresses.|A TPM gives early warning when a technical goal is at risk.|2
work|Tailoring|Adapt an organization’s processes to a specific project and its constraints.|Decide what to add or remove using evidence, agreements and appropriate approval.|5|7
se|Product line management|Manage a related family of variants rather than isolated one-off designs.|Shared assets and intentional variation can support different customer needs.|5
se|Model-based SE|Use formal models across requirements, design, analysis and V&V.|A one-time diagram alone does not establish a model-based approach.|5
se|Interface control working group|Bring the owners of both sides of an interface together to agree on exchanges.|Clarify responsibilities, timing and what each party must provide.|4|4
se|Lean SE|Remove waste and improve the flow of work that delivers value.|Cutting a useful review just to reduce paperwork can introduce costly rework.|5
se|Agile SE|Adapt development as understanding of requirements evolves.|Changing knowledge creates risk. Feedback lets teams respond before rework grows.|5
work|Electromagnetic compatibility|Operate near other electronics without causing or suffering disruptive interference.|Check both what the equipment emits and how it reacts to its environment.|4|13
work|Mass properties|Track weight, center of gravity and inertia as a payload evolves.|A total mass limit alone says nothing about how that mass is distributed.|4|13
work|Reliability|Design to prevent failures over the required period of operation.|Address failure causes early rather than relying solely on rapid repair.|4|13
work|Availability|Probability of satisfactory operation at the moment the system is needed.|Reliability, maintainability and the support environment all matter.|4|13
work|Maintainability|Ease and speed of restoring a failed unit by design.|Access panels and replaceable modules are design choices; replacing one is maintenance.|4|13
work|Resilience|Prepare for disruption, absorb it and recover or adapt.|A system can be resilient even when an adverse event disrupts service.|4|13
work|Training needs analysis|Identify what operators and maintainers must learn to perform assigned tasks.|Start from the work people must do and the level of proficiency required.|4|13
design|Functional decomposition|Break “produce a map” into locating the rover, capturing readings and assigning coordinates.|This divides work by what must happen, before deciding which hardware or person will perform each task.|0
design|Traceability|Follow the glare requirement back to a crew interview and forward to a field trial.|Links in both directions help the team assess changes and find missing evidence.|0
design|Derived requirement|A shared clock becomes necessary only after two cameras are chosen for stereo imaging.|An architecture decision created a new obligation. Capture why it is needed and how to check it.|3
sos|Geographical distribution|The telescope network has instruments on several continents.|Separation makes communication between participating systems an important design consideration.|6
tech|Configuration audit|Compare the recorded build list with the installed controller and its firmware.|Check the actual configuration against the approved records before using the test results.|2
life|Retirement stage|The mission ends. Operators shut down the last relay and archive the command records.|Decommissioning may depend on choices made years earlier about data, power and disposal.|1
`).map(([s,a,q,w,d,j],i)=>({id:'c'+i,s,a,q,w,d:+d,j:+j}));
