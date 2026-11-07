// Blockly toolbox definition — exposes all car blocks grouped by category

window.CAR_TOOLBOX = {
  kind: 'categoryToolbox',
  contents: [
    {
      kind: 'category',
      name: 'Control',
      colour: '#E37939',
      contents: [
        { kind: 'block', type: 'car_start' },
        { kind: 'block', type: 'car_end' },
        { kind: 'block', type: 'car_wait', fields: { DURATION: 1 } },
      ],
    },
    {
      kind: 'category',
      name: 'Movement',
      colour: '#F4A060',
      contents: [
        { kind: 'block', type: 'car_move_forward',   fields: { DURATION: 1 } },
        { kind: 'block', type: 'car_move_backward',  fields: { DURATION: 1 } },
        { kind: 'block', type: 'car_turn_left' },
        { kind: 'block', type: 'car_turn_right' },
        { kind: 'block', type: 'car_turn_around' },
        { kind: 'block', type: 'car_turn_left_for',  fields: { DURATION: 0.5 } },
        { kind: 'block', type: 'car_turn_right_for', fields: { DURATION: 0.5 } },
        { kind: 'block', type: 'car_set_speed',      fields: { LEVEL: '3' } },
      ],
    },
    {
      kind: 'category',
      name: 'Loops',
      colour: '#BF6430',
      contents: [
        { kind: 'block', type: 'car_repeat',       fields: { TIMES: 3 } },
        { kind: 'block', type: 'car_loop_forever' },
      ],
    },
    {
      kind: 'category',
      name: 'Lights',
      colour: '#EBA548',
      contents: [
        { kind: 'block', type: 'car_light_on' },
        { kind: 'block', type: 'car_light_off' },
        { kind: 'block', type: 'car_light_flash', fields: { TIMES: 3 } },
      ],
    },
  ],
};
