(function () {
  var d = window.PORTFOLIO;
  var $ = function (id) { return document.getElementById(id); };
  function make(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function link(href, text) {
    var a = make('a', '', text);
    a.href = href;
    return a;
  }

  // Shared parts
  document.title = (document.body.dataset.title || 'Portfolio') + ' | ' + d.name;
  $('brand').textContent = d.name;
  $('footText').textContent = d.name + (d.school ? ', ' + d.school : '');
  if (d.github) { $('footGithub').href = d.github; } else { $('footGithub').hidden = true; }
  if (d.linkedin) { $('footlinkedin').href = d.linkedin; } else { $('footlinkedin').hidden = true; }
  // Home page
  if ($('heroName')) {
    $('heroName').textContent = d.name;
    var meta = [d.role, d.school].filter(Boolean).join(', ');
    $('heroMeta').textContent = meta;
    $('heroMeta').hidden = !meta;
    $('heroBio').textContent = d.bio;

    if (d.photo) {
      var img = $('heroPhoto');
      img.src = d.photo;
      img.alt = 'Portrait of ' + d.name;
      img.hidden = false;
      $('heroGrid').classList.add('has-photo');
    }

    var skills = $('skills');
    d.skills.forEach(function (g) {
      var box = make('div', 'skill');
      box.appendChild(make('h3', '', g.title));
      if (g.blurb) box.appendChild(make('p', '', g.blurb));
      var ul = make('ul');
      g.items.forEach(function (i) { ul.appendChild(make('li', '', i)); });
      box.appendChild(ul);
      skills.appendChild(box);
    });

    var list = $('projectList');
    if (!d.projects.length) list.appendChild(make('p', '', 'No projects yet.'));
    d.projects.forEach(function (p) {
      var row = make('article', 'proj');
      var left = make('div');
      left.appendChild(make('h3', '', p.title));
      left.appendChild(make('p', '', p.summary));
      row.appendChild(left);
      row.appendChild(make('p', 'stack', p.stack));
      var links = make('p', 'links');
      if (p.url) links.appendChild(link(p.url, 'Live site'));
      if (p.repo) links.appendChild(link(p.repo, 'Source'));
      row.appendChild(links);
      list.appendChild(row);
    });
  }

  // Contact page: opens the visitor's email app with the message ready to send
  var form = $('contactForm');
  if (form) {
    if (d.email) {
      var a = link('mailto:' + d.email, d.email);
      $('contactEmail').append(' You can also write to ', a, '.');
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = new FormData(form);
      var subject = 'Portfolio message from ' + f.get('name');
      var body = f.get('body') + '\n\n' + f.get('name') + '\n' + f.get('email');
      window.location.href = 'mailto:' + d.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      $('notice').hidden = false;
    });
  }
})();
